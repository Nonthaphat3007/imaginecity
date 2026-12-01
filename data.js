// Imagine City story & quiz data; text and paths are taken from the supplied 10-page PDF.
// Scoring codes are INTERNAL and intentionally not shown beside answers to avoid influencing players.
const FIELDS = ['DGA','DGD','IGD','AFX','DEN'];
const BRANCH = {
 DGA:{name:'Digital Arts',thai:'ศิลปะดิจิทัล',color:'#f99538',tag:'นักรังสรรค์จินตนาการ',background:'art',icon:'art',mascot:'dga',district:'ตรอกจินตนาการ',career:['Illustrator','Concept Artist','Character Designer','Webtoon / Comic Artist','Storyboard Artist','Background Artist','Art Toy Designer','Sticker / LINE Creator']},
 DGD:{name:'Digital Graphic Design',thai:'กราฟิกดีไซน์',color:'#379df2',tag:'นักสร้างอัตลักษณ์แห่งธานี',background:'design',icon:'typography',mascot:'dgd',district:'ถนนเอกลักษณ์',career:['Graphic Designer','Brand Identity Designer','Art Director','UI Designer','Packaging Designer','Editorial Designer','Motion Graphic Designer']},
 IGD:{name:'Interactive and Game Design',thai:'ออกแบบเกมและอินเทอร์แอคทีฟ',color:'#58c650',tag:'นักสร้างเป้าหมายแห่งเกม',background:'game',icon:'game',mascot:'igd',district:'สนามแห่งการเล่น',career:['Game Designer','Level Designer','Game Artist','VR / AR Designer','Game Producer','Narrative Designer','Technical Artist']},
 AFX:{name:'Computer Animation and Visual Effects',thai:'แอนิเมชันและวิชวลเอฟเฟกต์',color:'#ad71f4',tag:'ผู้มอบชีวิตแด่ภาพ',background:'film',icon:'film',mascot:'afx',district:'กำแพงแห่งเรื่องราว',career:['3D Animator','3D Modeler','VFX Artist','Compositor','Rigging Artist','Lighting Artist','Texture Artist','Motion Capture Artist']},
 DEN:{name:'Digital Entertainment',thai:'ดิจิทัลเอนเตอร์เทนเมนต์',color:'#ff4b9f',tag:'ผู้รวมใจให้เป็นหนึ่ง',background:'show',icon:'music',mascot:'den',district:'เวทีแห่งตัวตน',career:['Content Creator','Event / Show Producer','Streaming Producer','VTuber / Virtual Talent Producer','Entertainment Marketer','Community Manager','Scriptwriter']},
};
const q=(id,chapter,title,intro,question,bg, choices)=>({id,chapter,title,intro,question,bg,choices:Object.entries(choices).map(([field,text])=>({field,text}))});
const QUESTIONS={
 '1.1':q('1.1',1,'ตื่นขึ้นมา','ดวงไฟลอยมาใกล้ ๆ แล้วกระซิบว่า “เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย”','สิ่งแรกที่เธอทำคือ…','city',{
  DGA:'หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง',DGD:'เดินดูป้ายที่ตัวอักษรซีดจนอ่านไม่ออก แล้วลองจัดใหม่ให้อ่านง่ายขึ้น',IGD:'ถามดวงไฟว่าเมืองนี้มีกติกาอะไร แล้วจะผ่านด่านไปได้ยังไง',AFX:'ลองดันของรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงนิ่งสนิทแบบนี้',DEN:'ตะโกนเรียกคนในเมืองให้มารวมกันที่จัตุรัส'}),
 '1.2':q('1.2',1,'ของติดตัว','ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว','เธอเลือกหยิบ…','art',{
 DGA:'สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า',DGD:'ชุดสีกับตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง',IGD:'ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น',AFX:'กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้',DEN:'ไมโครโฟนที่เสียงดังไปทั่วทั้งเมือง'}),
 '1.3':q('1.3',1,'ทางแยกห้าสาย','ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน','เธอเดินเข้าสายไหนก่อน?','friends',{
 DGA:'สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด',DGD:'สายที่เต็มไปด้วยป้ายร้านและโลโก้',IGD:'สายที่มีเสียงเกมกับแสงไฟหลากสี',AFX:'สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์',DEN:'สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน'}),
 '2.1':q('2.1',2,'สะพานที่พังครึ่งหนึ่ง','สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่','เธอจะข้ามไปยังไง?','broken-bridge',{
 DGA:'วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ',DGD:'ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง',IGD:'ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง',AFX:'ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น',DEN:'ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ'}),
 '2.2':q('2.2',2,'เด็กน้อยร้องไห้','เด็กคนหนึ่งนั่งร้องไห้ข้างทาง เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว','เธอช่วยหนูน้อยยังไง?','friends',{
 DGA:'วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้',DGD:'ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้',IGD:'สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น',AFX:'ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้',DEN:'ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น'}),
 '2.3':q('2.3',2,'ร้านเก่าแก่ที่ใกล้ปิด','เจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว','เธอจะตอบเขาว่า…','old-shop',{
 DGA:'หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร',DGD:'หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน',IGD:'หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ',AFX:'หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก',DEN:'หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา'}),
 'gate':q('gate',3,'ด่านทดสอบหน้าประตูหินผา','ทุกคนต้องเจอประตูหินบานใหญ่ก่อนเดินทางต่อ','เธอพร้อมฝึกอะไรทุกวัน?','city',{
 DGA:'วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น',DGD:'จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว',IGD:'คิดเป็นระบบ เป็นขั้นเป็นตอน',AFX:'ทำให้ภาพเคลื่อนไหวและดูสมจริง',DEN:'พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน'}),
 '4.1':q('4.1',4,'เจอเพื่อนสี่คน','ที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีของที่ตัวเองยังทำไม่ได้','เธอเลือกเป็นคนที่…','friends',{
 DGA:'ช่วยวาดภาพให้ทุกคนเห็นตรงกัน',DGD:'ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ',IGD:'คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก',AFX:'ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง',DEN:'เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน'}),
 '4.2':q('4.2',4,'เพื่อนเห็นไม่ตรงกัน','กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน','เธอทำอะไร?','friends',{
 DGA:'วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง',DGD:'ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น',IGD:'เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์',AFX:'ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง',DEN:'ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้'}),
 '5.1':q('5.1',5,'ขึ้นเวที','เวทีว่างเปล่ากำลังรอเธออยู่','ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…','festival',{
 DGA:'ภาพวาดขนาดยักษ์ ที่คนทั้งเมืองเงยหน้ามอง',DGD:'ภาพลักษณ์ใหม่ของเมือง ที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน',IGD:'เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน',AFX:'โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง',DEN:'การแสดงสดที่ทุกคนมีส่วนร่วมได้'}),
 '5.2':q('5.2',5,'สีกลับมาแล้ว','เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ','เธออยากให้พวกเขาจำเธอว่าเป็นใคร?','restored',{
 DGA:'คนที่ให้กำเนิดตัวละครที่ทุกคนรัก',DGD:'คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์',IGD:'คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น',AFX:'คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง',DEN:'คนที่ทำให้ทุกคนมารวมกันได้'}),
};
// Four career-path options per district, per PDF. Districts don't give a score.
const DISTRICTS={
 DGA:{title:'ย่านศิลป์: ตรอกจินตนาการ',intro:'ศิลปินสูงวัยยื่นขวดสีวิเศษให้ แล้วถามว่า “เธออยากเป็นคนแบบไหนในเมืองนี้”',options:[['คนที่สร้างตัวละครให้ทั้งโลกจำได้','Character Designer'],['คนที่วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต','Concept Artist / Background Artist'],['คนที่เล่าเรื่องด้วยภาพหลายช่อง','Webtoon / Comic / Storyboard Artist'],['คนที่ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม','Illustrator / Art Toy / Sticker Creator']]},
 DGD:{title:'ย่านดีไซน์: ถนนเอกลักษณ์',intro:'นักออกแบบยืนอยู่หน้าร้านที่ป้ายยังว่างเปล่า แล้วถามว่า “ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่ง เธออยากให้เป็นที่ไหน”',options:[['ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน','Brand Identity Designer'],['หน้าจอแอปและเว็บไซต์ของเมือง','UI Designer'],['กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บไว้','Packaging Designer'],['โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง','Art Director / Key Visual Designer']]},
 IGD:{title:'ย่านเกม: สนามแห่งการเล่น',intro:'หัวหน้าสนามเกมเดินมาหาแล้วถามว่า “เกมของเธอจะเริ่มจากอะไร”',options:[['คิดกติกาและระบบให้คนเล่นแล้วติดใจ','Game Designer / Level Designer'],['ออกแบบฉากและตัวละครในเกม','Game Artist'],['สร้างโลกเสมือนที่เดินเข้าไปได้จริง','VR / AR Designer'],['ดูแลทีมให้เกมไปถึงมือผู้เล่นได้','Game Producer']]},
 AFX:{title:'ย่านภาพยนตร์: กำแพงแห่งเรื่องราว',intro:'ผู้กำกับลึกลับยื่นสคริปต์ให้แล้วถามว่า “เธออยากคุมฉากไหนของหนังเรื่องนี้”',options:[['ตัวละครที่ขยับเหมือนมีชีวิตจริง','3D Animator / Rigging Artist'],['ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า','3D Modeler / Texture Artist'],['ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ','VFX Artist'],['การรวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว','Compositor']]},
 DEN:{title:'ย่านบันเทิง: เวทีแห่งตัวตน',intro:'พิธีกรประจำเมืองยื่นไมค์ให้แล้วถามว่า “บทบาทไหนทำให้เธอใจเต้นแรงที่สุด”',options:[['คนคิดรายการและคอนเทนต์ที่ทุกคนรอดูทุกสัปดาห์','Content Creator / Scriptwriter'],['คนจัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน','Event / Show Producer'],['คนเบื้องหลังตัวตนเสมือนและสตรีมเมอร์','Virtual Talent / Streaming Producer'],['คนที่ทำให้ชุมชนแฟนคลับเติบโต','Entertainment Marketer / Community Manager']]},
};
const CHAPTERS={
 1:{title:'ตื่นขึ้นในเมืองไร้สี',body:'ทุกอย่างรอบตัวเธอเป็นสีเทา แต่มือของเธอยังขยับได้ และยังมีอะไรให้ทำอีกเยอะ',bg:'city'},
 2:{title:'ปัญหาของชาวเมือง',body:'เดินไปได้ไม่กี่ก้าว เธอก็เจอคนที่ต้องการความช่วยเหลือทุกมุมถนน',bg:'broken-bridge'},
 3:{title:'ย่านของเธอ',body:'ดวงไฟพาเธอเดินเข้าไปในย่านที่ใกล้ตัวเธอที่สุด บางคนอาจได้สำรวจสองย่าน',bg:'city'},
 4:{title:'เพื่อนร่วมทาง',body:'ประตูหินเปิดออก และเธอไม่ได้เดินต่อคนเดียวอีกแล้ว',bg:'friends'},
 5:{title:'คืนเทศกาล',body:'ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ที่ยังว่างอยู่',bg:'festival'},
};
const RESULTS={
 DGA:'ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า “นี่แหละโลกที่เราเคยฝันถึง”',
 DGD:'ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน',
 IGD:'ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ',
 AFX:'ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว',
 DEN:'เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน',
};
const MIXED={
 'DGD+DGA':'นักออกแบบที่เล่าเรื่องด้วยภาพวาด', 'DGD+AFX':'นักออกแบบที่ทำให้ภาพขยับ', 'DGD+IGD':'นักออกแบบประสบการณ์', 'DGD+DEN':'นักออกแบบที่เล่าเรื่องเก่ง',
 'DGA+AFX':'นักวาดที่ทำให้ภาพมีชีวิต','DGA+IGD':'นักวาดโลกของเกม','DGA+DEN':'ครีเอเตอร์สายวาด',
 'AFX+IGD':'นักสร้างโลกเสมือนจริง','AFX+DEN':'นักเล่าเรื่องด้วยภาพยนตร์','IGD+DEN':'นักสร้างสนามเล่นให้คนมารวมกัน',
};
const SCORE_IDS=['1.1','1.2','1.3','2.1','2.2','2.3','gate','4.1','4.2','5.1','5.2'];

Object.assign(BRANCH.DGA,{career:['Illustrator','Concept Artist','Character Designer','Webtoon / Comic Artist','Storyboard Artist','Background Artist','Art Toy Designer','Sticker / LINE Creator',"Children’s Book Illustrator",'Visual Development Artist']});
Object.assign(BRANCH.DGD,{career:['Graphic Designer','Brand Identity Designer','Art Director','UI Designer','Packaging Designer','Editorial Designer','Social Media Designer','Motion Graphic Designer','Poster / Key Visual Designer','Creative Director']});
Object.assign(BRANCH.IGD,{career:['Game Designer','Level Designer','Game Artist','UI/UX Designer for Games','VR / AR Designer','Game Producer','Narrative Designer','Technical Artist','Playtest Designer','Esports Content Producer']});
Object.assign(BRANCH.AFX,{career:['3D Animator','3D Modeler','VFX Artist','Compositor','Rigging Artist','Lighting Artist','Texture Artist','Motion Capture Artist','Layout / Previs Artist','Visual Effects Supervisor']});
Object.assign(BRANCH.DEN,{career:['Content Creator','Event / Show Producer','Streaming Producer','VTuber / Virtual Talent Producer','Entertainment Marketer','Social Media Manager','Video Producer','Community Manager','Scriptwriter','Brand Experience Designer']});
