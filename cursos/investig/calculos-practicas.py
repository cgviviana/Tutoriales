"""Datos ficticios reproducibles. No son resultados reales. Python 3, numpy, scipy."""
import csv,json
from pathlib import Path
import numpy as np
from scipy import stats,optimize
P=Path(__file__).parent
items=['plan1','plan2','plan3','foco1','foco2','foco3']
fields=['id','grupo','minutos_estudio','minutos_traslado','nota_pre','nota_post',*items,'fase','entrevista']
def gen(seed,first=False):
 rng=np.random.default_rng(seed); n=240
 latent=rng.multivariate_normal([0,0],[[1,.22],[.22,1]],n)
 a=np.clip(np.round(3+latent[:,[0,0,0,1,1,1]]*.8+rng.normal(0,.48,(n,6))),1,5).astype(int)
 study=np.clip(np.round(32+latent[:,0]*9+rng.normal(0,8,n)),5,70)
 travel=np.clip(np.round(23+rng.normal(0,10,n)),3,65)
 pre=np.clip(np.round(3.4+.13*latent[:,0]+rng.normal(0,.35,n),1),1,5)
 group=np.where(np.arange(n)%2==0,'A','B')
 post=np.clip(np.round(pre+.13+.1*(group=='A')+rng.normal(0,.23,n),1),1,5)
 rows=[]
 original=list(csv.DictReader((P/'jamovi-datos-practica.csv').open())) if first else []
 texts=['Apago las notificaciones y logro estudiar.','El viaje me deja poco tiempo para repasar.','Hago un horario, pero el celular me distrae.','El calendario me ayuda a terminar a tiempo.','Me concentro mejor cuando dejo el teléfono lejos.','Aunque tengo horario, el transporte me retrasa.']
 if not first:texts=['Trabajo con una lista y termino la tarea.','El ruido me hace perder el hilo.','Tengo un plan, pero las interrupciones me frenan.','Me funciona organizar los materiales antes.','Me concentro mejor en un lugar tranquilo.','Aunque planifico, llegan interrupciones.']
 for i in range(n):
  row=dict(zip(fields,[f'{"E" if first else "N"}{i+1:02d}',group[i],int(study[i]),int(travel[i]),float(pre[i]),float(post[i]),*map(int,a[i]),'AFE' if i<120 else 'AFC',texts[i] if i<6 else '']))
  if i<len(original):row.update(original[i])
  rows.append(row)
 return rows
def write(name,rows):
 with (P/name).open('w',encoding='utf-8',newline='') as f:
  w=csv.DictWriter(f,fields);w.writeheader();w.writerows(rows)
def alpha(A):return A.shape[1]/(A.shape[1]-1)*(1-A.var(axis=0,ddof=1).sum()/A.sum(axis=1).var(ddof=1))
def varimax(L):
 R=np.eye(L.shape[1])
 for _ in range(100):
  X=L@R
  u,_,v=np.linalg.svd(L.T@(X**3-X@np.diag(np.sum(X**2,axis=0))/L.shape[0]))
  new=u@v
  if np.max(np.abs(new-R))<1e-8:break
  R=new
 return L@R
def efa(X):
 R=np.corrcoef(X,rowvar=False);h=1-1/np.diag(np.linalg.inv(R))
 for _ in range(200):
  B=R.copy();np.fill_diagonal(B,h);v,Q=np.linalg.eigh(B)
  L=Q[:,-2:]*np.sqrt(np.maximum(v[-2:],0))
  new=np.clip((L*L).sum(axis=1),0,.999)
  if np.max(abs(new-h))<1e-7:break
  h=new
 L=varimax(L)
 # orient columns for readable comparison
 if abs(L[:3,0]).mean()<abs(L[:3,1]).mean():L=L[:,::-1]
 for j in range(2):
  if L[j*3:(j+1)*3,j].mean()<0:L[:,j]*=-1
 return L.tolist()
def cfa(X):
 # ML covariance model: latent variances 1, correlated factors, simple structure, positive residuals.
 S=np.cov(X,rowvar=False,ddof=1); n=len(X); p=6
 def mat(v):
  L=np.zeros((6,2));L[:3,0]=v[:3];L[3:,1]=v[3:6]
  Phi=np.array([[1,v[6]],[v[6],1]])
  return L@Phi@L.T+np.diag(np.exp(v[7:])),L
 def loss(v):
  C,_=mat(v)
  return np.linalg.slogdet(C)[1]+np.trace(np.linalg.solve(C,S))-np.linalg.slogdet(S)[1]-p
 fit=optimize.minimize(loss,[.6]*6+[.2]+[-1]*6,method='L-BFGS-B',bounds=[(.01,3)]*6+[(-.95,.95)]+[(-7,3)]*6)
 assert fit.success,fit.message
 C,L=mat(fit.x); df=21-13; chi=max(0,(n-1)*fit.fun); base=(n-1)*(np.log(np.diag(S)).sum()-np.linalg.slogdet(S)[1]); cfi=1-max(chi-df,0)/max(base-15,chi-df,1e-12)
 return {'chi':chi,'df':df,'cfi':cfi,'rmsea':np.sqrt(max((chi-df)/(df*(n-1)),0)),'rho':fit.x[6],'loadings':(L/np.sqrt(np.diag(C))[:,None]).tolist()}
def calc(rows):
 num=lambda k:np.array([float(r[k]) for r in rows])
 x,y,z,w=map(num,['minutos_estudio','minutos_traslado','nota_pre','nota_post'])
 g=np.array([r['grupo'] for r in rows]); A=np.array([[float(r[k]) for k in items] for r in rows])
 corr=stats.pearsonr(x,w); sw=stats.shapiro(w-z); t=stats.ttest_rel(w,z); diff=w-z; ci=stats.t.interval(.95,len(diff)-1,loc=diff.mean(),scale=stats.sem(diff));welch=stats.ttest_ind(w[g=='A'],w[g=='B'],equal_var=False)
 u=stats.mannwhitneyu(w[g=='A'],w[g=='B'],alternative='two-sided');r=stats.spearmanr(x,w);reg=stats.linregress(x,w)
 return {'n':len(x),'mean':float(x.mean()),'median':float(np.median(x)),'sd':float(x.std(ddof=1)),'missing':0,'nA':int((g=='A').sum()),'nB':int((g=='B').sum()),'meanA':float(w[g=='A'].mean()),'meanB':float(w[g=='B'].mean()),'r':corr.statistic,'rp':corr.pvalue,'sw':sw.statistic,'swp':sw.pvalue,'t':t.statistic,'tp':t.pvalue,'diff':diff.mean(),'ci':list(ci),'dz':diff.mean()/diff.std(ddof=1),'welch':welch.statistic,'wp':welch.pvalue,'u':u.statistic,'up':u.pvalue,'spearman':r.statistic,'sp':r.pvalue,'slope':reg.slope,'r2':reg.rvalue**2,'alpha':alpha(A[:,:3]),'itemrest':[stats.pearsonr(A[:,i],A[:,:3].sum(axis=1)-A[:,i]).statistic for i in range(3)],'efa':efa(A[:120]),'cfa':cfa(A[120:]),'eigen':np.linalg.eigvalsh(np.corrcoef(A[:120],rowvar=False))[::-1].tolist()}
if __name__=='__main__':
 a=gen(62026,True); b=gen(62027)
 write('caso-laura.csv',a);write('caso-nuevo.csv',b)
 for name,r in [('laura',a),('nuevo',b)]:
  for phase in ['AFE','AFC']:
   write(f'{name}-{phase.lower()}.csv',[x for x in r if x['fase']==phase])
  with (P/f'entrevistas-{name}.txt').open('w',encoding='utf-8') as f:
   f.write('DATOS INVENTADOS PARA APRENDER, no entrevistas reales.\n\n')
   for x in r[:6]:f.write(f'{x["id"]} — {x["entrevista"]}\n\n')
 results={'laura':calc(a),'nuevo':calc(b)}
 (P/'resultados-practicas.json').write_text(json.dumps(results,ensure_ascii=False,indent=2),encoding='utf-8')
 print(json.dumps(results,ensure_ascii=False))
