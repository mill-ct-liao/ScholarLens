const LensRules = (() => {
  // Canonical label, one or more venue names. Longest match wins.
  const conferences = {
    NeurIPS: ['NIPS', 'Advances in Neural Information Processing Systems','Neural Information Processing Systems'],
    ICML: ['International Conference on Machine Learning','Int Conf on Machine Learning'],
    ICLR: ['International Conference on Learning Representations'],
    AAAI: ['AAAI Conference on Artificial Intelligence','National Conference on Artificial Intelligence'],
    IJCAI: ['International Joint Conference on Artificial Intelligence','International Joint Conferences on Artificial Intelligence'],
    AISTATS: ['International Conference on Artificial Intelligence and Statistics','Artificial Intelligence and Statistics'],
    UAI: ['Conference on Uncertainty in Artificial Intelligence','Uncertainty in Artificial Intelligence'],
    COLT: ['Conference on Learning Theory','Computational Learning Theory'],
    CVPR: ['Conference on Computer Vision and Pattern Recognition','Computer Vision and Pattern Recognition','CVF Computer Vision and Pattern Recognition Conference'],
    ICCV: ['International Conference on Computer Vision'],
    ECCV: ['European Conference on Computer Vision'],
    ACL: ['Annual Meeting of the Association for Computational Linguistics','Annual Meeting of the ACL'],
    EMNLP: ['Conference on Empirical Methods in Natural Language Processing','Empirical Methods in Natural Language Processing'],
    NAACL: ['North American Chapter of the Association for Computational Linguistics','North American Chapter of the ACL'],
    KDD: ['SIGKDD','Knowledge Discovery and Data Mining','Knowledge Discovery & Data Mining','Knowledge Discovery in Databases and Data Mining'],
    'The Web Conference': ['WWW','ACM Web Conference','International Conference on World Wide Web','International World Wide Web Conference'],
    SIGIR: ['Research and Development in Information Retrieval','Research & Development in Information Retrieval'],
    'ACM MM': ['ACMMM','ACM International Conference on Multimedia','ACM Multimedia'],
    'ACM RecSys': ['RecSys','Conference on Recommender Systems'],
    ICRA: ['International Conference on Robotics and Automation'],
    RSS: ['Robotics Science and Systems'],
    CoRL: ['Conference on Robot Learning'],
    SIGMOD: ['International Conference on Management of Data'],
    VLDB: ['PVLDB','Proceedings of the VLDB Endowment','Very Large Data Bases'],
    ICDE: ['International Conference on Data Engineering']
  };
  const journals = {
    JMLR: ['Journal of Machine Learning Research','J Mach Learn Res'],
    TMLR: ['Transactions on Machine Learning Research'],
    TPAMI: ['PAMI','Transactions on Pattern Analysis and Machine Intelligence','Trans Pattern Anal Mach Intell'],
    IJCV: ['International Journal of Computer Vision','Int J Comput Vis'],
    TACL: ['Transactions of the Association for Computational Linguistics'],
    'Computational Linguistics': [],
    'Nature Machine Intelligence': ['Nat Mach Intell'],
    AIJ: ['Artificial Intelligence'],
    JAIR: ['Journal of Artificial Intelligence Research'],
    TKDE: ['Transactions on Knowledge and Data Engineering'],
    TNNLS: ['Transactions on Neural Networks and Learning Systems'],
    TIP: ['Transactions on Image Processing'],
    'Pattern Recognition': []
  };

  // Editable starting preferences, independent of author position.
  const groups = {
    'Machine learning': ['NeurIPS ICML ICLR JMLR','TMLR COLT AISTATS UAI TNNLS MLJ','ECML-PKDD ACML AutoML IJCNN'],
    'AI': ['AAAI IJCAI AIJ JAIR','AAMAS ICAPS KR ECAI','PRICAI IEA-AIE'],
    'Vision': ['CVPR ICCV ECCV TPAMI IJCV','WACV BMVC TIP MICCAI MedIA TMI','ACCV ICPR ICIP FG'],
    'NLP': ['ACL EMNLP NAACL TACL','EACL COLING AACL CoNLL LREC','IJCNLP NLPCC PACLIC'],
    'Speech': ['', 'ICASSP Interspeech TASLP','ASRU SLT'],
    'Data & search': ['KDD SIGIR SIGMOD VLDB ICDE TKDE','WSDM CIKM ICDM SDM TOIS','PAKDD ECIR DASFAA'],
    'Robotics': ['RSS CoRL ICRA TRO','IROS RA-L','ICRAI'],
    'Software': ['ICSE FSE ASE ISSTA TSE','MSR ICSME ICPC TOSEM','SANER'],
    'Systems': ['OSDI SOSP NSDI MLSys EuroSys','USENIX-ATC SoCC','Middleware'],
    'Security': ['S&P CCS USENIX-Security NDSS','ACSAC','RAID'],
    'HCI & graphics': ['CHI UIST SIGGRAPH TOG','CSCW I3D',''],
    'Multimedia': ['TMM','ICMR ICME','MMM']
  };
  const meta = {};
  for (const [area,levels] of Object.entries(groups)) levels.forEach((line,i)=>{
    for (const k of line.split(' ').filter(Boolean)) meta[k]={area,rank:['S','A','B'][i]};
  });
  const add=(label,area,rank)=>{meta[label]={area,rank}};
  add('Nature Machine Intelligence','Machine learning','S');
  add('Computational Linguistics','NLP','A');
  add('Pattern Recognition','Vision','A');
  add('ACM MM','Multimedia','S');
  add('The Web Conference','Data & search','S');
  add('ACM RecSys','Data & search','A');
  Object.assign(conferences,{
    WACV:['Winter Conference on Applications of Computer Vision','Winter Conference on Applications of Computer Vis'],
    ACCV:['Asian Conference on Computer Vision'], BMVC:['British Machine Vision Conference'],
    ICPR:['International Conference on Pattern Recognition'], ICIP:['International Conference on Image Processing'],
    FG:['International Conference on Automatic Face and Gesture Recognition'],
    MICCAI:['Medical Image Computing and Computer Assisted Intervention'],
    EACL:['European Chapter of the Association for Computational Linguistics','European Chapter of the ACL'],
    COLING:['International Conference on Computational Linguistics'], AACL:['Asia Pacific Chapter of the Association for Computational Linguistics','Asia Pacific Chapter of the ACL'],
    CoNLL:['Conference on Computational Natural Language Learning'], LREC:['International Conference on Language Resources and Evaluation','Language Resources and Evaluation Conference'],
    IJCNLP:['International Joint Conference on Natural Language Processing'],NLPCC:['Natural Language Processing and Chinese Computing'], PACLIC:['Pacific Asia Conference on Language Information and Computation'],
    ICASSP:['International Conference on Acoustics Speech and Signal Processing'], Interspeech:['Annual Conference of the International Speech Communication Association'],
    ASRU:['Automatic Speech Recognition and Understanding'], SLT:['Spoken Language Technology'],
    'ECML-PKDD':['European Conference on Machine Learning and Principles and Practice of Knowledge Discovery in Databases','Machine Learning and Knowledge Discovery in Databases'],
    ACML:['Asian Conference on Machine Learning'], AutoML:['International Conference on Automated Machine Learning'], IJCNN:['International Joint Conference on Neural Networks'],
    AAMAS:['Autonomous Agents and Multiagent Systems','Autonomous Agents and Multi Agent Systems'], ICAPS:['International Conference on Automated Planning and Scheduling'],
    KR:['Principles of Knowledge Representation and Reasoning'],ECAI:['European Conference on Artificial Intelligence'],
    PRICAI:['Pacific Rim International Conference on Artificial Intelligence'],'IEA-AIE':['Industrial Engineering and Other Applications of Applied Intelligent Systems'],
    WSDM:['Web Search and Data Mining'],CIKM:['Conference on Information and Knowledge Management'],ICDM:['International Conference on Data Mining'],SDM:['SIAM International Conference on Data Mining'],
    PAKDD:['Pacific Asia Conference on Knowledge Discovery and Data Mining'],ECIR:['European Conference on Information Retrieval','European Conference on Advances in Information Retrieval'],
    DASFAA:['Database Systems for Advanced Applications'],
    IROS:['International Conference on Intelligent Robots and Systems'],ICRAI:['International Conference on Robotics and Artificial Intelligence'],
    ICSE:['International Conference on Software Engineering'], FSE:['ESEC FSE','Foundations of Software Engineering'], ASE:['International Conference on Automated Software Engineering'], ISSTA:['International Symposium on Software Testing and Analysis'],
    MSR:['Mining Software Repositories'],ICSME:['International Conference on Software Maintenance and Evolution'],ICPC:['International Conference on Program Comprehension'], SANER:['Software Analysis Evolution and Reengineering'],
    OSDI:['Operating Systems Design and Implementation'],SOSP:['Symposium on Operating Systems Principles'],NSDI:['Networked Systems Design and Implementation'],MLSys:['Machine Learning and Systems'],
    EuroSys:['European Conference on Computer Systems'],'USENIX-ATC':['USENIX Annual Technical Conference'],SoCC:['Symposium on Cloud Computing'],Middleware:['International Middleware Conference'],
    'S&P':['IEEE Symposium on Security and Privacy'],CCS:['ACM Conference on Computer and Communications Security','ACM SIGSAC Conference on Computer and Communications Security'],
    'USENIX-Security':['USENIX Security Symposium'],NDSS:['Network and Distributed System Security'],ACSAC:['Annual Computer Security Applications Conference'],RAID:['Research in Attacks Intrusions and Defenses'],
    CHI:['Conference on Human Factors in Computing Systems'],UIST:['User Interface Software and Technology'],SIGGRAPH:['ACM SIGGRAPH'],CSCW:['Computer Supported Cooperative Work and Social Computing'],I3D:['Interactive 3D Graphics and Games'],
    ICMR:['International Conference on Multimedia Retrieval'],ICME:['International Conference on Multimedia and Expo'],MMM:['International Conference on Multimedia Modeling','International Conference on Multimedia Modelling']
  });

  Object.assign(journals,{
    MLJ:['Machine Learning'], MedIA:['Medical Image Analysis'], TMI:['Transactions on Medical Imaging'],TASLP:['Transactions on Audio Speech and Language Processing'],
    TOIS:['Transactions on Information Systems'],TRO:['Transactions on Robotics','T RO'],'RA-L':['Robotics and Automation Letters','RAL'],
    TSE:['Transactions on Software Engineering'],TOSEM:['Transactions on Software Engineering and Methodology'],TOG:['Transactions on Graphics'],TMM:['Transactions on Multimedia']
  });
  // Each venue has one primary field so that field totals remain additive.
  const areas={
    'Artificial Intelligence (AI)':'AAAI IJCAI AIJ JAIR AAMAS ICAPS KR ECAI PRICAI IEA-AIE',
    'Machine Learning':'NeurIPS ICML ICLR JMLR TMLR COLT AISTATS UAI TNNLS MLJ ECML-PKDD ACML AutoML IJCNN',
    'Computer Vision':'CVPR ICCV ECCV TPAMI IJCV WACV BMVC TIP ACCV ICPR ICIP FG',
    'Medical Imaging':'MICCAI MedIA TMI',
    'Natural Language Processing (NLP)':'ACL EMNLP NAACL TACL EACL COLING AACL CoNLL LREC IJCNLP NLPCC PACLIC',
    'Speech & Audio':'ICASSP Interspeech TASLP ASRU SLT',
    'Data Mining':'KDD ICDM SDM PAKDD TKDE',
    'Information Retrieval':'SIGIR WSDM CIKM TOIS ECIR',
    'Databases':'SIGMOD VLDB ICDE DASFAA',
    'Software Engineering':'ICSE FSE ASE ISSTA TSE MSR ICSME ICPC TOSEM SANER',
    'Operating Systems & Storage':'OSDI SOSP EuroSys USENIX-ATC',
    'Computer Networks':'NSDI',
    'Cloud & Distributed Systems':'SoCC Middleware',
    'Machine Learning Systems':'MLSys',
    'Security & Privacy':'S&P CCS USENIX-Security NDSS ACSAC RAID',
    'Human–Computer Interaction':'CHI UIST CSCW',
    'Computer Graphics':'SIGGRAPH TOG I3D'
  };
  for(const [field,names] of Object.entries(areas))for(const n of names.split(' '))meta[n].area=field;
  for(const [n,field] of [['The Web Conference','Web & Social Computing'],['ACM RecSys','Recommender Systems'],['Nature Machine Intelligence','Machine Learning'],['Pattern Recognition','Computer Vision'],['Computational Linguistics','Natural Language Processing (NLP)']])meta[n].area=field;
  const extraFields={
    'Data Mining':[
      ['A','DMKD','Data Mining and Knowledge Discovery'],['A','TKDD','Transactions on Knowledge Discovery from Data']],
    'Databases':[
      ['S','PODS','Symposium on Principles of Database Systems'],['S','TODS','Transactions on Database Systems'],['A','EDBT','Extending Database Technology'],['A','CIDR','Conference on Innovative Data Systems Research']],
    'Web & Social Computing':[
      ['A','ICWSM','International AAAI Conference on Web and Social Media','International Conference on Web and Social Media'],['A','WebSci','Web Science Conference'],['A','TWEB','Transactions on the Web'],['A','ISWC','International Semantic Web Conference']],
    'Recommender Systems':[['A','TORS','Transactions on Recommender Systems']],
    'Computer Architecture':[
      ['S','ASPLOS','Architectural Support for Programming Languages and Operating Systems'],['S','ISCA','International Symposium on Computer Architecture'],['S','MICRO','International Symposium on Microarchitecture'],['S','HPCA','High Performance Computer Architecture'],['A','TACO','Transactions on Architecture and Code Optimization']],
    'Computer Networks':[
      ['S','SIGCOMM','ACM Special Interest Group on Data Communication','ACM SIGCOMM Conference'],['A','INFOCOM','IEEE Conference on Computer Communications'],['A','CoNEXT','Emerging Networking Experiments and Technologies'],['S','ToN','Transactions on Networking']],
    'Operating Systems & Storage':[['S','FAST','File and Storage Technologies'],['A','TOS','Transactions on Storage'],['A','SYSTOR','International Systems and Storage Conference']],
    'Cloud & Distributed Systems':[
      ['S','PODC','Principles of Distributed Computing'],['A','DISC','International Symposium on Distributed Computing'],['A','ICDCS','International Conference on Distributed Computing Systems'],['A','DSN','Dependable Systems and Networks'],['A','TPDS','Transactions on Parallel and Distributed Systems']],
    'High-Performance Computing':[
      ['S','SC','International Conference for High Performance Computing Networking Storage and Analysis','International Conference on High Performance Computing Networking Storage and Analysis'],['S','PPoPP','Principles and Practice of Parallel Programming'],['A','HPDC','High Performance Parallel and Distributed Computing'],['A','ICS','International Conference on Supercomputing'],['A','IPDPS','International Parallel and Distributed Processing Symposium']],
    'Mobile & Ubiquitous Computing':[
      ['S','MobiCom','Mobile Computing and Networking'],['S','MobiSys','Mobile Systems Applications and Services'],['S','SenSys','Embedded Networked Sensor Systems'],['S','UbiComp','Pervasive and Ubiquitous Computing'],['A','TMC','Transactions on Mobile Computing'],['A','IMWUT','Proceedings of the ACM on Interactive Mobile Wearable and Ubiquitous Technologies']],
    'Performance & Measurement':[['S','SIGMETRICS','Measurement and Modeling of Computer Systems'],['S','IMC','Internet Measurement Conference'],['A','POMACS','Proceedings of the ACM on Measurement and Analysis of Computing Systems']],
    'Embedded & Real-Time Systems':[
      ['S','RTSS','Real Time Systems Symposium'],['A','RTAS','Real Time and Embedded Technology and Applications Symposium'],['A','EMSOFT','International Conference on Embedded Software'],['A','TECS','Transactions on Embedded Computing Systems']],
    'Design Automation':[['S','DAC','Design Automation Conference'],['S','ICCAD','International Conference on Computer Aided Design'],['A','TCAD','Transactions on Computer Aided Design of Integrated Circuits and Systems']],
    'Programming Languages':[
      ['S','PLDI','Programming Language Design and Implementation'],['S','POPL','Principles of Programming Languages'],['S','ICFP','International Conference on Functional Programming'],['S','OOPSLA','Object Oriented Programming Systems Languages and Applications'],['S','TOPLAS','Transactions on Programming Languages and Systems'],['A','CGO','Code Generation and Optimization']],
    'Algorithms & Complexity':[
      ['S','FOCS','Foundations of Computer Science'],['S','STOC','Symposium on Theory of Computing'],['S','SODA','Symposium on Discrete Algorithms'],['S','JACM','Journal of the ACM'],['S','SICOMP','SIAM Journal on Computing'],['A','ICALP','International Colloquium on Automata Languages and Programming'],['A','ESA','European Symposium on Algorithms'],['A','SoCG','Symposium on Computational Geometry']],
    'Logic & Verification':[['S','LICS','Logic in Computer Science'],['S','CAV','Computer Aided Verification'],['A','TACAS','Tools and Algorithms for the Construction and Analysis of Systems'],['A','FMCAD','Formal Methods in Computer Aided Design']],
    'Cryptography':[['S','CRYPTO','Advances in Cryptology CRYPTO'],['S','EUROCRYPT','Advances in Cryptology EUROCRYPT'],['S','ASIACRYPT','Advances in Cryptology ASIACRYPT'],['A','TCC','Theory of Cryptography Conference'],['S','JOC','Journal of Cryptology']],
    'Economics & Computation':[['S','EC','ACM Conference on Economics and Computation','ACM Conference on Electronic Commerce'],['A','WINE','Web and Internet Economics'],['A','TEAC','Transactions on Economics and Computation']],
    'Bioinformatics':[['S','ISMB','Intelligent Systems for Molecular Biology'],['S','RECOMB','Research in Computational Molecular Biology'],['A','Bioinformatics','Oxford Bioinformatics'],['A','TCBB','Transactions on Computational Biology and Bioinformatics']],
    'Computer Graphics':[['S','SIGGRAPH Asia','ACM SIGGRAPH Asia'],['A','Eurographics','European Association for Computer Graphics'],['A','CGF','Computer Graphics Forum']],
    'Visualization & XR':[['S','VIS','IEEE Visualization Conference'],['S','IEEE VR','IEEE Conference on Virtual Reality and 3D User Interfaces','IEEE Virtual Reality Conference'],['S','TVCG','Transactions on Visualization and Computer Graphics'],['A','ISMAR','International Symposium on Mixed and Augmented Reality']],
    'Computing Education':[['S','SIGCSE','Technical Symposium on Computer Science Education'],['A','ICER','International Computing Education Research'],['A','ITiCSE','Innovation and Technology in Computer Science Education'],['A','TOCE','Transactions on Computing Education']],
    'Quantum Computing':[['S','QIP','Quantum Information Processing Conference'],['A','QCE','International Conference on Quantum Computing and Engineering'],['A','TQC','Theory of Quantum Computation Communication and Cryptography']],
    'Information Theory':[['S','ISIT','International Symposium on Information Theory'],['S','TIT','Transactions on Information Theory']],
    'Human–Computer Interaction':[['A','IUI','International Conference on Intelligent User Interfaces'],['A','DIS','Designing Interactive Systems Conference'],['A','TOCHI','Transactions on Computer Human Interaction']]
  };
  const extraJournals=new Set('DMKD TKDD TODS TWEB TORS TACO ToN TOS TPDS TMC IMWUT POMACS TECS TCAD TOPLAS JACM SICOMP JOC TEAC Bioinformatics TCBB CGF TVCG TOCE TIT TOCHI'.split(' '));
  for(const [field,items] of Object.entries(extraFields))for(const [rank,label,...aliases] of items){
    add(label,field,rank);
    (extraJournals.has(label)?journals:conferences)[label]=aliases;
  }
  const journalRanks45=Object.freeze({"TPAMI":"S","TACL":"S","CSUR":"S","Nature Machine Intelligence":"S","TOG":"S","TIP":"S","IJCV":"S","JSAC":"S","TKDE":"S","TNNLS":"S","TMM":"S","Computational Linguistics":"A","MedIA":"A","TOIS":"A","TEC":"A","TMI":"A","TCYB":"A","TCSVT":"A","TITS":"A","TIFS":"A","TMC":"A","Bioinformatics":"A","Pattern Recognition":"A","TOSEM":"A","TOCHI":"A","AIJ":"A","TSE":"A","TDSC":"A","TRO":"A","TFS":"B","TAC":"B","TVCG":"B","TASLP":"B","TPDS":"B","JACM":"B","TSC":"B","JAIR":"B","MLJ":"B","VLDBJ":"B","RA-L":"B","TIST":"B","ToN":"B","TBD":"B","TKDD":"B","TC":"B","TOMM":"B","TIT":"B","SICOMP":"B","DMKD":"B","IEEE TCC":"B","TOIT":"B","TCAD":"B","TOPLAS":"B","IMWUT":"B","CGF":"C","TOCS":"C","TWEB":"C","TOCE":"C","TECS":"C","TOSN":"C","TCBB":"C","TACO":"C","TOS":"C","TOPS":"C","TALG":"C","TODS":"C","JOC":"C","TOMS":"C","POMACS":"C","TALLIP":"C","TOCL":"C","TEAC":"C","TMLR":"A","JMLR":"S","TORS":"C","TAI":"B"});
  for (const [label,[area,aliases]] of Object.entries({"CSUR":["General Computer Science",["ACM Computing Surveys","Computing Surveys","Comput Surv"]],"JSAC":["Computer Networks",["IEEE Journal on Selected Areas in Communications","Journal on Selected Areas in Communications","J Sel Areas Commun"]],"TEC":["Artificial Intelligence (AI)",["IEEE Transactions on Evolutionary Computation","Transactions on Evolutionary Computation","Trans Evol Comput"]],"TCYB":["Artificial Intelligence (AI)",["IEEE Transactions on Cybernetics","Transactions on Cybernetics","Trans Cybern"]],"TCSVT":["Multimedia",["IEEE Transactions on Circuits and Systems for Video Technology","Transactions on Circuits and Systems for Video Technology","Trans Circuits Syst Video Technol"]],"TITS":["Intelligent Transportation",["IEEE Transactions on Intelligent Transportation Systems","Transactions on Intelligent Transportation Systems","Trans Intell Transp Syst"]],"TIFS":["Security & Privacy",["IEEE Transactions on Information Forensics and Security","Transactions on Information Forensics and Security","Trans Inf Forensics Security"]],"TDSC":["Security & Privacy",["IEEE Transactions on Dependable and Secure Computing","Transactions on Dependable and Secure Computing","Trans Dependable Secure Comput"]],"TFS":["Artificial Intelligence (AI)",["IEEE Transactions on Fuzzy Systems","Transactions on Fuzzy Systems","Trans Fuzzy Syst"]],"TAC":["Human–Computer Interaction",["IEEE Transactions on Affective Computing","Transactions on Affective Computing","T-AFFC","TAFFC","Trans Affect Comput"]],"TSC":["Cloud & Distributed Systems",["IEEE Transactions on Services Computing","Transactions on Services Computing","Trans Serv Comput"]],"VLDBJ":["Databases",["The VLDB Journal","VLDB Journal","VLDB J","Very Large Data Bases Journal"]],"TIST":["Artificial Intelligence (AI)",["ACM Transactions on Intelligent Systems and Technology","Transactions on Intelligent Systems and Technology","Trans Intell Syst Technol"]],"TBD":["Data Mining",["IEEE Transactions on Big Data","Transactions on Big Data","Trans Big Data"]],"TC":["Computer Architecture",["IEEE Transactions on Computers","Transactions on Computers","Trans Comput"]],"TOMM":["Multimedia",["ACM Transactions on Multimedia Computing Communications and Applications","Transactions on Multimedia Computing Communications and Applications","Transactions on Multimedia Computing, Communications, and Applications","Trans Multimedia Comput Commun Appl"]],"IEEE TCC":["Cloud & Distributed Systems",["IEEE Transactions on Cloud Computing","Transactions on Cloud Computing","Trans Cloud Comput"]],"TOIT":["Computer Networks",["ACM Transactions on Internet Technology","Transactions on Internet Technology","Trans Internet Technol"]],"TOCS":["Operating Systems & Storage",["ACM Transactions on Computer Systems","Transactions on Computer Systems","Trans Comput Syst"]],"TOSN":["Computer Networks",["ACM Transactions on Sensor Networks","Transactions on Sensor Networks","Trans Sensor Netw"]],"TOPS":["Security & Privacy",["ACM Transactions on Privacy and Security","Transactions on Privacy and Security","Trans Priv Secur"]],"TALG":["Algorithms & Complexity",["ACM Transactions on Algorithms","Transactions on Algorithms","Trans Algorithms"]],"TOMS":["Algorithms & Complexity",["ACM Transactions on Mathematical Software","Transactions on Mathematical Software","Trans Math Softw"]],"TALLIP":["Natural Language Processing (NLP)",["ACM Transactions on Asian and Low-Resource Language Information Processing","Transactions on Asian and Low-Resource Language Information Processing","Trans Asian Low Resour Lang Inf Process"]],"TOCL":["Logic & Verification",["ACM Transactions on Computational Logic","Transactions on Computational Logic","Trans Comput Log"]],"TAI":["Artificial Intelligence (AI)",["IEEE Transactions on Artificial Intelligence","Transactions on Artificial Intelligence","Trans Artif Intell"]]})) {
    journals[label]=aliases;
    add(label,area,journalRanks45[label]);
  }
  for(const label of Object.keys(journals))meta[label].rank=journalRanks45[label];
  journals['Nature Machine Intelligence'].push('NMI');
  journals['Pattern Recognition'].push('PR');
  journals['Computational Linguistics'].push('CL');
  // Canonicalize the primary field independently from the user's rank overrides.
  const fields=[...new Set(Object.values(meta).map(m=>m.area))].sort((a,b)=>a.localeCompare(b));
  const normalize = s => s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/&/g,' and ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const catalog = Object.entries({...conferences,...journals}).flatMap(([label, aliases]) =>
    [label,...aliases].filter(Boolean).map(alias=>({label, key:normalize(alias),kind:Object.hasOwn(journals,label)?'journal':'conf'}))
  ).sort((a,b)=>b.key.length-a.key.length);
  function venue(raw) {
    raw=raw.replace(/\((?:[A-Z][A-Z0-9-]{1,9}|ToN|MedIA)\)(?=\s*(?:[,.:;]|\d|$))/g,(m,i)=>i>0&&Object.hasOwn(journals,m.slice(1,-1))?' ':m);
    const v = normalize((raw.trim().startsWith('(')?raw:raw.replace(/\((?:TMLR|JMLR|TACL|TPAMI|IJCV|JAIR|TKDE|TNNLS|TIP|TOG|TSE|TOSEM|TMM|TMI|TRO|TASLP)\)/gi,' '))).replace(/\bacm (?:international )?\d+(?:st|nd|rd|th) international conference on multimedia\b/g,'acm international conference on multimedia').replace(/\b(\d+)(?:st|nd|rd|th) acm international conference on multimedia\b/g,'acm international conference on multimedia');
    if (!v || /\b(arxiv|preprints?|corr|biorxiv|medrxiv|workshops?|wkshps?|adjunct|wacvw|accvw|bmvcw|cvpr workshops|cvprw|iccvw|eccvw|iclrw|neuripsw|companion|tutorials?|demonstrations?|demos?|doctoral|student research|shared tasks?|extended abstracts?|industry track|posters? and demos?|satellite events?|short paper track)\b/.test(v)) return null;
    if (/\b(pattern recognition letters|machine learning research proceedings|international conference on machine learning and applications|international conference on machine learning and computing|international conference on computer vision theory|multimedia systems|data engineering bulletin|sigmod record|sigkdd explorations|sigir forum|aaai spring|aaai fall|artificial intelligence review|artificial intelligence in medicine|ieee computer society conference on computer vision and pattern recognition workshops)\b/.test(v)) return null;
    if (/\bmultimedia computing\b/.test(v)&&!/^((?:acm )?transactions on multimedia computing communications and applications|(?:acm )?trans multimedia comput commun appl)\b/.test(v))return null;
    if (/…|\.\.\./.test(raw)) {
      const truncated = [
        ['CVPR', /computer vision and pattern$/],
        ['NAACL', /north american chapter(?: of(?: the(?: association(?: for(?: computational)?)?)?)?)?$/],
        ['EMNLP', /empirical methods in natural(?: language)?$/],
        ['ACL', /annual meeting of the association for computational$/],
        ['ICLR', /international conference on learning rep(?:resentations?)?$/],
        ['NeurIPS', /advances in neural information processing$/],
        ['TPAMI', /transactions on pattern analysis and machine$/]
      ].find(([,pattern])=>pattern.test(v));
      if(truncated) return {label:truncated[0],kind:'partial'};
    }
    if (/\blrec coling\b/.test(v)) return {label:'COLING',kind:'conf'};
    if (/\b(?:sigcomm computer communication review|sigplan notices|sigsac review|acm queue|siggraph sketches|icse companion|chi extended abstracts|acm sigcse bulletin)\b/.test(v))return null;
    if (/\b(?:proceedings of the acm on programming languages|pacmpl)\b/.test(v)){
      const name=v.match(/\b(popl|oopsla|pldi|icfp)\d?\b/);
      if(name)return {kind:'conf',label:name[1].toUpperCase()};
    }
    for (const c of catalog) {
      if (!(' '+v+' ').includes(' '+c.key+' ')) continue;
      if(['sc','ec','micro','fast','disc','esa','wine','dis','vis','crypto','ics','fg','kr','raid','chi'].includes(c.key)){
        const standalone=new RegExp('^(?:(?:proceedings of |proc |the |acm |ieee |[0-9]{4} )*)'+c.key+'(?:$| [0-9]| (?:oral|poster|spotlight|conference|symposium|main)\\b)');
        if(!standalone.test(v)&&!raw.includes('('+c.label+')'))continue;
      }
      if(c.key==='tcc' && /^ieee tcc\b/.test(v))continue;
      if(c.key==='vldb' && /^(?:the )?vldb (?:j|journal)\b/.test(v))continue;
      if(c.key==='media' && !/\bMedIA\b/.test(raw)) continue;
      if(c.label==='MLJ' && /machine learning (research|and|for|applications)/.test(v)) continue;
      if(c.label==='AutoML' && /automl (?:conference|conf|[0-9])/.test(v)===false && c.key==='automl' && v!=='automl') continue;
      if(c.label==='ICPC' && /programming contest/.test(v)) continue;
      if(c.label==='ICML' && /asian conference|european conference/.test(v)) continue;
      if(c.label==='ICSE' && /software engineering education|software engineering in practice|software engineering and knowledge engineering/.test(v)) continue;
      if(c.label==='ICDM' && /data mining and/.test(v)) continue;
      if (c.kind === 'journal' && !new RegExp('^(?:(?:ieee|the|acm|ieee acm|elsevier) )?'+c.key+'(?:$| [0-9]| vol\\b| online\\b| in press\\b| early access\\b)').test(v)) continue;
      if (c.label==='ACM MM' && /\b(multimedia asia|multimedia systems|multimedia computing)\b/.test(v)) continue;
      if (c.label==='The Web Conference' && /\bwww (?:com|org|net)\b|https?:|www\./i.test(raw)) continue;
      if (c.label==='ACL' && /\b(eacl|aacl|regional|chapter|joint conference on natural language processing)\b/.test(v)) continue;
      if (c.label==='AAAI' && /\b(aaai press|aaai publications|icwsm|aaai conference on web)\b/.test(v)) continue;
      return {label:c.label,kind:c.kind};
    }
    return null;
  }
  const workshopRE=/\b(?:workshops?|workshp|wkshps?|wksp|workshopproceedings|wksps?|collocated workshops?|wacvw|accvw|bmvcw|cvprw|iccvw|eccvw|iclrw|neuripsw|icmlw|aaaiw|icraw|icsew|icdew|icdmw|aclw|emnlpw|kddw|ijcaiw|ws)\b/;
  function paper(raw){
    const v=normalize(raw);
    if(workshopRE.test(v)||/\bwork[ -]shops?\b/i.test(raw))return {kind:'workshop',label:'',track:'Workshop',format:''};
    if(/\b(?:arxiv|preprint|biorxiv|medrxiv|corr|companion|demonstrations?|demos?|tutorials?|doctoral|adjunct|industry track|student research|shared tasks?|extended abstracts?|satellite events?)\b/.test(v))return null;
    const findings=/\bfindings\b/.test(v);
    const present=['Oral','Spotlight','Poster'].filter(k=>new RegExp('\\b'+k.toLowerCase()+'s?\\b').test(v));
    const format=present.length===1?present[0]:'Unspecified';
    if(findings){
      const named=v.match(/\b(?:emnlp|naacl|eacl|aacl|ijcnlp|acl|coling)\b/g)||[];
      // "Findings of the ACL: EMNLP" belongs to EMNLP. Joint editions count once.
      let name=named.find(s=>s!=='acl'&&s!=='ijcnlp')||named.at(-1);
      if(/empirical methods in natural language processing/.test(v))name='emnlp';
      if(/north american chapter/.test(v))name='naacl';
      if(/european chapter/.test(v))name='eacl';
      if(/asia pacific chapter/.test(v))name='aacl';
      if(!name||(/findings of (the )?acl$/.test(v)&&/…|\.\.\./.test(raw)))return {label:'',kind:'unresolved',track:'Findings',format};
      return {kind:'conf',label:name.toUpperCase(),track:'Findings',format};
    }
    const m=venue(raw);
    if(!m||m.kind!=='conf')return m;
    return {...m,track:/\bmain (?:track|conference|proceedings)\b/.test(v)?'Main':'Unspecified',format};
  }
  function name(s) {
    return normalize(s.replace(/\([^()]*\)|（[^（）]*）|\[[^\]]*\]/g,' ').replace(/^(?:prof(?:essor)?|dr)\.?\s+/i,'').replace(/([a-z])([A-Z][a-z])/g,'$1 $2'));
  }
  function author(profile, line, aliases=[]) {
    const first=line.split(/[,，;；、]|\s+and\s+|\s+&\s+/i)[0].trim();
    const a=name(first);
    if (!a || /…|\.\.\.|\bet al\b/i.test(first)) return 'unknown';
    const people=[profile,...aliases].map(name).filter(Boolean);
    if (aliases.some(x=>name(x)===a)) return 'first';
    if (people.includes(a)) {
      const tokens=a.split(' ');
      if(tokens.length>1 && tokens.slice(0,-1).every(x=>x.length===1)) return 'maybe';
      return 'first';
    }
    for (const person of people) {
      const p=person.split(' '), w=a.split(' ');
      if (p.length<2 || w.length<2 || p.at(-1)!==w.at(-1)) continue;
      const initials=x=>x.slice(0,-1).map(t=>t[0]).join('');
      const compact=x=>x.slice(0,-1).join('');
      if (compact(w)===compact(p) || initials(p)===compact(w) || initials(w)===compact(p)
          || (w[0]===p[0] && (p.length===2 || w.length===2))
          || (w[0][0]===p[0][0] && (w[0].length===1 || p[0].length===1) && (p.length===2 || w.length===2 || initials(p)===initials(w)))) return 'maybe';
    }
    return 'other';
  }

  function position(profile,line,aliases=[]){
    const by=line.split(/[,，;；、]|\s+and\s+|\s+&\s+/i);
    const status=author(profile,line,aliases);
    if(status!=='maybe') return status;
    const p=name(profile).split(' '), a=name(by[0]).split(' ');
    if(p.length<2 || p.at(-1)!==a.at(-1)) return 'maybe';
    const init=p.slice(0,-1).map(t=>t[0]).join('');
    const matches=x=>{const k=name(x).split(' ');return k.at(-1)===p.at(-1)&&k.slice(0,-1).join('')===init};
    if(matches(by[0]) && !by.slice(1).some(x=>matches(x)||name(x)===name(profile))) return 'initials';
    return 'maybe';
  }
  return {venue:paper,journalRanks45,position,conferences,journals,meta,fields};
})();
