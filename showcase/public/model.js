export const accounts={candidate:{email:'candidate@talentbridge.example',password:'TalentDemo2027'},employer:{email:'employer@talentbridge.example',password:'TalentDemo2027'}};
export const stages=['Pending','Reviewed','Interview','Accepted','Rejected'];
export const types=['Full-time','Part-time','Remote','Contract','Internship'];
export const categories=['Technology','Design','Marketing','Finance','Operations','Engineering'];
export const seed=()=>({jobs:[
['j1','Product Designer','Northline Studio','London, UK','Remote','Design','£48,000–£65,000','Design intuitive digital experiences. Work with a small multidisciplinary team.'],
['j2','Frontend Engineer','Northline Studio','Manchester, UK','Full-time','Technology','£55,000–£75,000','Build accessible web interfaces and collaborate with product teams.'],
['j3','Marketing Strategist','Cedar & Finch','Toronto, Canada','Contract','Marketing','C$65,000–C$85,000','Develop campaigns and measure customer engagement.'],
['j4','Financial Analyst','Meridian Works','New York, USA','Full-time','Finance','$75,000–$95,000','Translate financial data into useful planning insights.'],
['j5','Operations Coordinator','Harbour Collective','Bristol, UK','Part-time','Operations','£24,000–£30,000','Coordinate schedules, suppliers and operational reporting.'],
['j6','Graduate Engineer','Fieldstone Systems','Melbourne, Australia','Internship','Engineering','A$55,000–A$65,000','Support engineering documentation and project delivery.'],
['j7','UX Researcher','Northline Studio','Remote','Remote','Design','£42,000–£58,000','Plan research and synthesise findings with designers.'],
['j8','Data Engineer','Meridian Works','Dublin, Ireland','Full-time','Technology','€60,000–€80,000','Create reliable data pipelines and improve data quality.']
].map(([id,title,company,location,type,category,salary,description])=>({id,title,company,location,type,category,salary,description,status:'Open',owner:company==='Northline Studio'})),applications:[{id:'a1',jobId:'j1',name:'Demo Candidate',email:accounts.candidate.email,status:'Pending',own:true},{id:'a2',jobId:'j2',name:'Taylor Morgan',email:'taylor@example.com',status:'Reviewed',own:false}]});
export function filterJobs(jobs,{q='',location='',type='',category=''}={}){const has=(s,v)=>s.toLowerCase().includes(v.trim().toLowerCase());return jobs.filter(j=>j.status==='Open'&&has(j.title+' '+j.company+' '+j.description,q)&&has(j.location,location)&&(!type||j.type===type)&&(!category||j.category===category));}
export function authenticate(email,password){return Object.keys(accounts).find(r=>accounts[r].email===email.trim().toLowerCase()&&accounts[r].password===password)||null;}
export function addApplication(data,jobId){if(!data.jobs.some(j=>j.id===jobId&&j.status==='Open')||data.applications.some(a=>a.jobId===jobId&&a.own))return data;return {...data,applications:[...data.applications,{id:crypto.randomUUID(),jobId,name:'Demo Candidate',email:accounts.candidate.email,status:'Pending',own:true}]};}
