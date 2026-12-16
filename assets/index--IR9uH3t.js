(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},t=([e,n,r])=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(n).forEach(e=>{i.setAttribute(e,String(n[e]))}),r?.length&&r.forEach(e=>{let n=t(e);i.appendChild(n)}),i},n=(n,r={})=>t([`svg`,{...e,...r},n]),r=[[`path`,{d:`M12 5v14`}],[`path`,{d:`m19 12-7 7-7-7`}]],i=[[`path`,{d:`M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`}]],a=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],o=[[`path`,{d:`M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5`}],[`path`,{d:`M8 14v.5`}],[`path`,{d:`M16 14v.5`}],[`path`,{d:`M11.25 16.25h1.5L12 17z`}]],s=[[`path`,{d:`M20 6 9 17l-5-5`}]],c=[[`path`,{d:`m15 18-6-6 6-6`}]],l=[[`path`,{d:`m9 18 6-6-6-6`}]],ee=[[`path`,{d:`M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z`}],[`path`,{d:`M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z`}]],u=[[`path`,{d:`M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z`}],[`path`,{d:`M16 8 2 22`}],[`path`,{d:`M17.488 15H9`}]],te=[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0`}],[`path`,{d:`M16 17h4`}],[`path`,{d:`M4 13h4`}]],ne=[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],re=[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`}],[`path`,{d:`M15 5.764v15`}],[`path`,{d:`M9 3.236v15`}]],ie=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],ae=[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],oe=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],se=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],d=[[`rect`,{x:`16`,y:`16`,width:`6`,height:`6`,rx:`1`}],[`rect`,{x:`2`,y:`16`,width:`6`,height:`6`,rx:`1`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`6`,rx:`1`}],[`path`,{d:`M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3`}],[`path`,{d:`M12 12V8`}]],ce=[[`path`,{d:`M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`}],[`path`,{d:`M2 6h4`}],[`path`,{d:`M2 10h4`}],[`path`,{d:`M2 14h4`}],[`path`,{d:`M2 18h4`}],[`path`,{d:`M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`}]],le=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],ue=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}],[`path`,{d:`M12 7v5l4 2`}]],de=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],fe=[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`}]],f=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],pe=[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],me=[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`}],[`path`,{d:`M20 2v4`}],[`path`,{d:`M22 4h-4`}],[`circle`,{cx:`4`,cy:`20`,r:`2`}]],he=[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`}]],ge=[[`path`,{d:`M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5`}],[`path`,{d:`M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244`}],[`path`,{d:`M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05`}]],_e=[[`path`,{d:`M8 3.1V7a4 4 0 0 0 8 0V3.1`}],[`path`,{d:`m9 15-1-1`}],[`path`,{d:`m15 15 1-1`}],[`path`,{d:`M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z`}],[`path`,{d:`m8 19-2 3`}],[`path`,{d:`m16 19 2 3`}]],ve=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],ye=[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],be=[[`path`,{d:`M2 12q2.5 2 5 0t5 0 5 0 5 0`}],[`path`,{d:`M2 19q2.5 2 5 0t5 0 5 0 5 0`}],[`path`,{d:`M2 5q2.5 2 5 0t5 0 5 0 5 0`}]],xe=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],p={station:`月见坂站`,store:`街角便利店`,river:`澄川步道`,books:`灯下书房`,bridge:`星见天桥`},Se=[`序章　开学第一天`,`一　缺失的三分钟`,`二　借来的耳朵`,`三　两份证词`,`尾声　明日的预约`],m={note:[`事实`,`写给明年的信`,`放学前我写下「希望有人用书包替我占个座。靠窗，倒数第二排。」信封一直封着。`,`放心，我没拆。爪子又不能把信封原样粘回去。`],echo:[`事实`,`她接上的半句话`,`我说到「占个座」就停了。隔着没拆的信封，她接了句「靠窗，倒数第二排」。`,`我也想知道，为什么我一闭眼就能看见那间教室。`],thread:[`事实`,`生命羁绊`,`车祸后我的脉搏停止，她才结下契约。共享生命约一年，偶尔也会共享感官。`,`别熬夜。你心跳一快，我就睡不着。`],ticket:[`事实`,`出站印记`,`18:14，月见坂南口。那时我还拿着蓝伞。`,`便利店挨着南口。站在门口，就能听到闸机响。`],receipt:[`事实`,`湿透的小票`,`18:16，买了一个饭团。带着修过的蓝伞离开便利店。`,`你跑出店门时还拿着伞。伞后来怎么到了桥下？`],call:[`事实`,`紧急通话`,`18:17，桥脚有人拨出求救电话。行车录音里，三声铃之后是刹车声。`,`事故就在最后一声铃响后。这个我绝不会记错。`],order:[`推测`,`多出来的脚步`,`一分钟内从店里跑过天桥，我追的是黑猫。她在追一个叫她名字的声音。`,`明晚回车站，听听那三声铃究竟在叫谁。`],score:[`事实`,`旧线报站谱`,`下行末班的三音是中、高、低。旧书店收着沿线的声音档案。`,`你负责按键。我的爪子一次会按到两个。`],tape:[`未知`,`没有日期的录音`,`有人在旧线录音里叫她的名字。磁带盒的月牙上有两个针孔，左边没扎透。`,`留一遍给我单独听，好吗？我想试试能不能认出那个人。`],mine:[`事实`,`我的证词`,`第三声铃响时，我站在桥下，抬头看见伞骨内侧的红胶带。`,`我记得你是低着头的。先把这句也原样写下来。`],hers:[`事实`,`她的证词`,`同一刻，她在桥上俯身，看到伞面外侧的一圈银边。`,`那时我的爪子踩着冰冷的铁。我知道自己站在哪里。`],split:[`矛盾`,`倒置的视线`,`第三声铃在撞车前。按目击记录，我在桥上，她在路面。可我们各自记得对方看到的东西。`,`如果那一刻我借了你的眼睛，那我又把什么留给了你？`],letter:[`未知`,`寄往明天`,`北口的双人寄存单。半个「玛格」、一截像我签名的笔画，还有带两个针孔的月牙。`,`明晚一起去。说好了，这次谁也不许抢跑。`]},h={mirror:{title:`替我开口的那个人`,text:`我们也许早就共享着一部分记忆。她会不会是那个敢把心里话说出来的我？`,dialogue:`我：我们在车祸前就看见过对方眼里的东西。还有那封信……那间教室，你从没去过。
我：我有时候会想，要是我胆子再大一点就好了。想说的话，当场就能说出来。
我：玛格丽特，你会不会就是我心里那个……敢开口的人？
她看着我，耳朵慢慢往后折。
玛格丽特：那你今天想对谁说话？
我：森。他坐我前面。
玛格丽特：这句你得自己说。我又不认识他。`},reunion:{title:`迟了十年的赴约`,text:`契约前就有的联系和北口留下的两份痕迹，指向一次被我们忘掉的约定。`,dialogue:`我：如果我们以前就认识呢？那样，签约前视线就串到一起，多少说得通了。
我：录音里有人在等你。寄存单上偏偏还要两个人签字。
玛格丽特：你觉得另一个是你？
我：我想去找找看。也许我小时候来过这里，忘了。
她拿爪子量了量那截歪歪扭扭的笔画。
玛格丽特：明天先问问你妈妈。还有，你小时候写字也这么难看吗？`},archive:{title:`被寄存的记忆`,text:`旧录音和寄存单把她的名字引向同一处。也许她和我一样，保管着本该属于另一个人的记忆。`,dialogue:`我：那盘带子替你留着名字。你也替我记着那间教室，连风从哪边吹进来都知道。
我：要是北口寄存的东西，就是我们彼此忘掉的那部分记忆呢？
玛格丽特：那倒方便。找到柜子，把各自的东西领回去。
她伸爪碰了碰那封信。
玛格丽特：……领回去以后，我还能记得你坐在哪一排吗？
我：我再告诉你一次。你来找我，我就再说一次。`}},g={intro:{title:`开学第一天`,clue:`thread`,extra:`note`,summary:`我从群马县来东京念大学。入学第一天，放学路上我救下一只黑猫，她又救了我。`,script:()=>`@school
开学第一天，我的自我介绍只说了半句。
我刚在过道边站起来，教室后门就开了。
我：我从群马县来的。平时喜欢……
送讲义的学长：抱歉，借过一下啊。
我赶紧收起椅子，给他让路。等我再站直，下一排已经开始了。
昨晚我对着出租屋的穿衣镜练了七遍。亏我还特意给最后那个笑话留了停顿。
上周，我拖着一只旧箱子，从群马县的小镇搬来东京念大学。
临走前，妈送我到车站，说到了新地方，想跟谁说话就大大方方地去。
我当时还嫌她啰嗦。
中午，前排的男生回过头。
森：我们去食堂。你吃了吗？
我：啊，我带了饭。
森：哦，好。那下午见。
等我反应过来，带了饭也能一起去，他们已经下楼了。
我把便当盒从书包里拿出来，又放了回去。最后坐在楼梯口吃完了。
下午的新生课上，老师发给每个人一个淡黄色的信封。
老师：写封信给一年后的自己吧。自己保管，明年今天再拆。
窗户关不严，我拿笔袋压住被风掀起来的信纸，划掉了「交到很多朋友」。
「希望有人用书包替我占个座。靠窗，倒数第二排。」
封好口的时候，窗户上已经挂满了雨珠。
放学后，我在教务处补办忘了交的手续。出来时只剩我那把蓝伞还在门口。
@station
回出租屋要坐四站电车。我在月见坂下了车，跟着人群出了南口。
手机上，妈问「开学第一天怎么样」。
我打了个「挺」，想不出后半句。伞倒是很有精神，啪的一声自己弹开了。
闸机旁一只黑猫吓得往后一蹦。左眼旁边有一弯白毛。
我：抱歉，吓着你了吧。
它抖掉胡须上的水，扭头就走。
@store
我记得自己去便利店买了晚饭。再往后，有几段怎么也想不起来。
记得手指沾了点红胶。记得风从桥上掀过来，手里忽然一空。
还有三声铃。
@crossing
蓝伞在路面上打着转。一截红缎带从伞下钻了出来。
又是那只黑猫。它停在斑马线上，朝我这边看。
拐角处亮起两盏车灯。
我：小心！
我冲下最后几级台阶，把它朝路边一推。手心还留着它肚子上那点热气。
!刹车声刺进耳朵。后背重重地撞在地上。
雨落进眼睛里。我想眨一下眼，没能办到。
？？？：喂。听得见吗？
一只爪子碰了碰我的脖子，又换了个地方。
？？？：……心跳停了。
？？？：这个契约一辈子只能用一次。你得醒过来啊。
爪垫按上胸口时，我听见她说了一句话。
？？？：以我的命，续你的命。从今往后，我们共用这一年。
咚。
停了好久，才有第二下。
@station
我在站前长椅上惊醒。外套底下有个东西在动。
黑猫：别急着坐起来。慢点……哎，你压着我尾巴了。
我：……谁在说话？
扫地的大叔看了我一眼。
清扫员：小伙子，猫都叫半天了。饿了吧？
他走了。我低下头，那弯小小的白月亮正贴在我的手腕上。
黑猫：普通人听起来就是「喵」。你现在听到的，是顺着心跳传过去的意思。
我：那边那只橘猫呢？它在说什么？
黑猫：不知道。我听得懂人话。为什么你们觉得猫跟猫就一定能聊得来？
她从长椅上跳下去。一圈细金线随之升起，像有人在雨里慢慢撑开一把伞。
@witch
帽檐先于人影浮出来。银白的发梢擦过我手背，凉得和刚才那只爪子一模一样。
玛格丽特：我叫玛格丽特。你可以叫我玛格丽特小姐。
我：原来你能变成人？
玛格丽特：嗯。化身很费魔力，趁我还能用手，你摸摸这里。
她把两根手指搭在我的脉搏上。金线从她袖口穿出来，轻轻系住了我。
玛格丽特：你救了我。然后，你死了。我用生命羁绊契约把你拉了回来。
我：我死了？
我又摸了一次颈侧。每跳一下，指尖就跟着颤一下。可两下之间，胸口还会轻轻地再跳一次。
我：那现在……我还能活多久？
玛格丽特：我们俩加在一起，还剩大约一年。这根线烧尽以前，得想办法把它解开。
我：这契约……你不会解？
玛格丽特：我从记事起就会打这个结。谁教的，我从哪儿来的，一点也想不起来。
玛格丽特：我找了很久。今天好不容易有了点眉目。
她松开手，帽檐开始漏下细碎的光。
玛格丽特：有人在桥上喊我的名字。我以为那个人认识我，一路追到了马路上。
我：是在那三声铃响的时候吗？
玛格丽特：你也听见了？
@station
扑通。黑猫掉回我的外套里。
我：等一下。我们怎么回到车站了？
玛格丽特：我把咱俩挪到了长椅上。这下好了，连把你那封信烘干的魔力都没了。
我急忙摸了摸书包。信封只湿了一个角，封口还好好的。
玛格丽特：你还记得你是怎么从车站跑到桥下的吗？
我摇摇头。手伸进口袋，摸到湿漉漉的车票。也许能从这里查起。
玛格丽特：车站、便利店，还有河边。你挑个地方，我们把那几分钟补回来。
我在手机上开了一块线索板。要查的地方标成金色，想跟她一起去的地方标成蓝色。
给妈的那条消息还没发出去。我删掉那个「挺」，重新打了一行。
「不太顺利。晚点给你打电话。」`},ticket:{title:`南口的出站记录`,place:`station`,clue:`ticket`,summary:`站务员认出了我。出站时我手里有一把蓝伞。`,script:e=>`纸背上，一行被打票机压出来的凹痕慢慢浮现。黑猫把眼睛眯成两条细线。
玛格丽特：对，就是这个角度。灯光会在最浅的地方留下一道影子。
我：月见坂，南口。十八点十四分。
站务员：啊，蓝伞先生。你又回来啦？
他隔着玻璃比了一个很大的圆。
站务员：你的伞在闸机里突然弹开，差点把我整个罩住。你还鞠了三个躬。
我：可以不必记得那么细……
玛格丽特：有用。你刚出站时，手里有伞。
${e.receipt?`我摸到口袋里那张小票。两分钟后，我还带着它。`:`奇怪。我醒来时两只手都是空的。`}
站务员说，那会儿我一直回头。像是在等一个没跟上来的人。
玛格丽特：别急着填空。我们把能确定的先钉在板上。
她认真地在我屏幕上按了一下。屏幕没有反应。
我替她按了保存。`},receipt:{title:`伞架旁的收银台`,place:`store`,clue:`receipt`,summary:`便利店店员借我红胶带修伞。结账时我看见黑猫跑上了天桥。`,script:e=>`自动门响了两声。柜台里的人正把一卷红胶带塞回抽屉。
店员：怎么，刚粘上又开了？
我看看自己的食指。一小块胶还粘在指腹上。
我：刚才是我借的？
店员：对啊，你那把蓝伞有根骨头戳出来了。怕挂着人，非要再缠一道。
他往柜台底下指了指。我蹲下去，才发现底下还贴着我没撕干净的半截胶带。
我：我几点走的，您还记得吗？
他帮我补打了一张小票。十八点十六分，梅子饭团一个。
店员：你拿了伞就往外跑，饭团倒是忘了。给。
他递过来一只小纸袋，摸起来还有点温。隔着玻璃，我正好能看见天桥的楼梯。
一截红缎带晃过栏杆。我想起来了，收银机响的时候，那只猫正在往上跑。
${e.ticket?`我：从南口到这里，两分钟。还够我给伞打个补丁。`:`我：要是能查到出站时间，就知道我在这儿待了多久了。`}
玛格丽特：你站在这儿能看见我？
我：嗯。你那条红缎带，隔着一条街都认得出来。
她本来已经走到门边，听完这句，又折回来等我拆饭团。`},call:{title:`桥脚的求救电话`,place:`river`,clue:`call`,summary:`送货员给我听了行车录音。三声铃后，他在河边叫了救护车。`,script:()=>`河边停着一辆送货的小货车。司机正把一摞杂志从湿箱子搬进干箱子。
看见我，他的手停在了半空。
送货员：小哥？我刚才还在跟急救员说，人怎么一眨眼就没了。
我赶紧报了平安，留下名字和电话。他当着我的面回拨给了急救中心。
我帮他把最后一摞杂志挪好。他翻出通话记录，指尖还在发颤。
送货员：十八点十七分。我一听见刹车就打了电话。车上的录音还开着，喏。
沙沙的雨声里，远远传来三声铃。第二声高，最后一声沉下去。
刺耳的刹车声。然后是车门打开，他跑下车喊人的声音。
我：可以倒回去听吗？
他倒了三遍。第三遍时，黑猫把耳朵压得平平的。
我蹲下来，替她挡住扬声器。
送货员：救护车来时只剩把伞。我交到桥头值班室了。你也去医院瞧瞧，别让家里人担心。
我点点头。走出十几步，掌心那点抖才慢慢停下来。
玛格丽特：刚刚……是我在抖。抱歉，吓到你了。`},order:{title:`一分钟的路程`,needs:[`ticket`,`receipt`,`call`],clue:`order`,summary:`按时间排好证物后，我们发现我在最后一分钟突然加速。第二夜要去车站查铃声。`,script:()=>`@store
我把三条记录连在一起。十四分出站，十六分还在柜台，十七分已经倒在桥脚。
我：从这里走到桥脚，一分钟够吗？
玛格丽特：我得走两分多。你腿长，试试？
沿着便利店旁的楼梯，上桥，再下到路口。按我平时的步子走，两分二十秒。
我：再跑一趟。
玛格丽特：……行。等我上来。
她钻进我外套的兜帽。跑到桥脚时，秒表刚好跳到五十九。
@river
我：我在便利店看见你上桥，后来你怎么跑到路面上去了？
玛格丽特：桥上有人叫我。听着听着，声音又到了桥下。你追着我跑，就没听见吗？
我：我只听见铃响。第一声的时候，风把伞从我手上吹走了。
她竖起耳朵。远处有列电车进站，广播前响了两声短铃。
玛格丽特：少一声。再等一班试试。
我们又等了一班。还是两声。
我：我先去医院看看。明天放学后，咱们再去车站问问？
玛格丽特：好。明天我在南口等你。
我刚走两步，又停了下来。
我：玛格丽特，今天晚上……我要是一睡就醒不过来了呢？
她跳上我的肩膀，把前爪搁在我颈侧。两个拍子，一快一慢。
玛格丽特：你睡前负责听我的。天亮之前，换我听你的。
那晚，检查完回到出租屋，我给妈打了四十分钟电话。她听我讲完食堂那件事，笑了一声。
妈妈：下回你就说，带了饭，正好一起吃。
我把手机放下。枕头边，那只说要替我守夜的猫，已经睡得打起了小呼噜。`},score:{title:`寻找三声铃`,place:`station`,needs:[`order`],clue:`score`,summary:`站内旧谱指向灯下书房。下行末班的音序是中、高、低。`,script:e=>`@school
第二天我多装了两块煎蛋卷，想着中午可以分给森。到了教室才听说，他今天请假了。
放学时，我在空教室里吃掉了最后两块。
@station
到了月见坂，玛格丽特正蹲在南口的时刻表底下。听我哼完三声铃，站务员从抽屉里翻出一本《告别北线》。
站务员：现在的报站铃只有两个音。三个音的，十年前就停了。
他把册子翻到一张乐谱。五线谱底下画了三只小燕子，第二只飞得最高。
我：第一只在中间，第二只在上面，第三只几乎碰到水。
玛格丽特：中、高、低。和昨晚听到的一样。
站务员：以前小孩都这么记。上行最后往上飞，下行嘛，燕子回巢。
${e.bell?`她把爪子轻轻搭在我手腕上，照我们约好的，敲了两下。`:`我在车票背后画下三只燕子。她嫌我画得太像鱼，又用爪尖添了尾巴。`}
我：可那会儿才傍晚六点多。谁会在桥上放十年前的末班车铃？
站务员：坡下那家旧书店收走了广播室的东西。老头子拿报站铃当索引，你按对才给听。
册子最后夹着一张剪报。拆除前的北口，屋檐下挂着一串风铃。
照片角落，有人用红笔圈出一小块阴影。放大到能看清纸的纤维，也只能辨出两只尖耳朵。
玛格丽特：……去书店吧。别对着一团墨点发呆。`},tape:{title:`调试三键唱机`,place:`books`,needs:[`score`],clue:`tape`,summary:`录音里有人呼唤玛格丽特。为了分清两段声音，我们约好分开记录当晚所见。`,script:e=>`按键依次陷下去。木箱里咔哒一响，一盘窄窄的磁带开始转动。
${e.page?`老板从书堆后探头，冲那位「不识字」的小客人眨了眨眼。`:`老板竖起一根手指，示意我们别出声。`}
老板给了我一副旧耳机。我戴上左边那只，右边那只，玛格丽特坚持要自己按在耳朵上。
广播：北线下行，末班电车即将进站。请在白线后等候。
有谁在离话筒很近的地方吸了一口气。
录音：等一等，玛格丽特。你又把自己的名字落在这里了。
我吓了一跳，手肘碰翻了一叠明信片。她也跟着一哆嗦。
玛格丽特：再放一遍。
第二遍，她把耳机摁得更紧。第三遍播完，她腾出一只爪子按了停止。
我：认得吗？
玛格丽特：不知道。奇怪，第一遍我听见她笑了一下。后两遍，连人声都没了。
我把转速调慢。「这里」两个字之间，真的漏出了一声极短的笑。
老板：那批带子里只有这一盘没写年月。盒子上倒是有个挺怪的记号。
纸盒上印着一弯白月，跟她眼边的白毛一模一样。两端各有一个针孔，左边那个只扎了一半。
我拍了张照片。她坚持让我再拍一张，第二张里多了一只按住盒角的爪子。
她把右边的耳机推给我。我试了试。只有雨声。
我把左右声道分开，各放了一遍。果然，那个女人的声音只录在左边。
我：左边这只一直戴在我耳朵上。
玛格丽特：上次在河边，你的手是不是也跟着我抖了？
我：你的意思是，你也能借我的耳朵听东西？
玛格丽特：好像只在受惊的时候漏过来一点。你心里在想什么，我可听不见。
我：那事故那一瞬间呢？
她把我刚写下的笔记合上。
玛格丽特：我们先各自记几个关键词。你去河边写你的，我到桥上录我的。等两份都齐了再对。
我把几个词敲进手机。她用爪子在车票背面划了几个记号，叼进了自己怀里。`},mine:{title:`写下我的视线`,place:`river`,needs:[`tape`],clue:`mine`,summary:`在河堤上，我独立写下第三声铃时的画面。伞骨在我头顶。`,script:e=>`她在长椅那头背过身，尾巴尖绕住前爪，摆出一副绝不偷看的姿势。
我新建了一页空白备忘录。写下「第三声铃」，停了一会儿，又把「我」删掉。
只写看得见的东西。
${e.stone?`手里那颗小石子还有一点温度。我数着水面上散开的波纹，试着把呼吸放慢。`:`河水推着一只纸杯，撞了桥墩三次。第三次，我终于记起了颜色。`}
蓝色。整个世界都是薄薄的蓝色，雨点在头顶炸成一朵朵灰白的小花。
一圈红胶带，第二圈贴歪了一点。伞骨末端垂下一根松掉的线。
我在往上看。视线低得离谱，水洼里的一张糖纸几乎和眼睛齐平。
手指打完最后一个字，掌心忽然传来针扎似的痛。我下意识地蜷起手，像要把爪子收回去。
我：可以了。
她走回来，没问我写了什么。只是把一只干燥的爪子，放进我空空的掌心。
${e.hers?`我锁好两份证词。现在可以把它们放在一起了。`:`我给这一页上了锁。下一份证词，留给桥上的她。`}`},hers:{title:`听她描述桥上`,place:`bridge`,needs:[`tape`],clue:`hers`,summary:`她记得从高处往下看。那一刻，伞面有一道银边。`,script:e=>`天桥的最后一级比前面都高一点。她跳上去，转过身来。
玛格丽特：录音打开了吗？不许打断。尤其不许露出那种「我也记得」的表情。
我按下录音。她清清嗓子，报了自己的名字。我回放给她听。
手机：喵。
玛格丽特：……删了。
我背过身，打开备忘录。她说一句，我就照着打一句。
玛格丽特：第三声铃。脚底下是铁的，冷，左边有颗铆钉突出来。
玛格丽特：我俯下身去，看到一把蓝伞。伞柄卡在路沿上。
身后传来爪尖划过铁皮的声音。
玛格丽特：边缘有一圈反光条。车灯一照，银色的。伞在转，我看不见底下是谁。
玛格丽特：然后我听见自己喊，小心。
她停了很久。手机屏幕暗了两次。
玛格丽特：奇怪的地方是，我明明记得自己张开了手。五根手指。那天我根本没有化身的余力。
我把这页存好，转过身。她这才松了一口气。
${e.ribbon?`她脖子上新打的结，被她蹭得稍稍歪了一点。我替她扶正。`:`她把缎带往下拽了拽，像是刚才那几个字勒得太紧。`}
${e.mine?`两份证词都齐了。她催我打开线索板，自己却退后了一步。`:`轮到我去河边写下自己那一份了。`}`},split:{title:`两双眼睛`,needs:[`mine`,`hers`],clue:`split`,summary:`若把视线对调，现场便说得通了。我们决定第三夜一起去取伞。`,script:()=>`@river
桥头值班室的灯已经灭了。门外还贴着昨晚那张寻人启事。
「目击者请联系值班员。男子从天桥铁梯冲下，推开路面的黑猫后倒地。」
我把两份证词并排摊开。属于我的那行字，挪到黑猫底下。她的，挪到男子底下。
严丝合缝。
玛格丽特：我在下面，记得的却是你从上面看到的东西。你也一样。
我：那条线把我们两个接反了？
玛格丽特：有一个问题。你记得第三声铃以后，发生了什么吗？
我：车灯。然后撞上来。然后你才……
风从桥下穿过去。夹在笔记里的小票忽然翻了一面。
我：那时候我们还没签契约。
这是我第一次看到她的毛，一根一根地竖起来。
玛格丽特：也许我们都记错了时间。也许那盘带子让我们做了同一个梦。还有一种可能……
我等着。她摇了摇头。
玛格丽特：今晚先到这里。明天值班员回来，我们拿到那把伞，看看两面究竟有什么。
我在日历上圈了第三个日子。这一次，她没有等我开口，就自己钻进了外套。`},umbrella:{title:`取回蓝伞`,place:`bridge`,needs:[`split`],clue:`letter`,extra:`echo`,summary:`我们在蓝伞里发现双人寄存单。她还接上了我写给一年后的那句话。`,script:()=>`第三天放学，我拿着学生证，去桥头值班室领回蓝伞。
值班员：送货的那小伙子捡到的。你看看，有没有摔坏？
我按下弹簧。银色反光条亮成一个整圆。伞骨上，第二圈红胶带果然贴歪了一点。
玛格丽特：等一下。缠胶带的时候，你摸到过这个吗？
她勾住一根松线。伞布的夹层里，滑出一张对折的油纸。
我：北口，十七号柜。凭单取件……两个人都得来。
玛格丽特：北口拆了得有十年了吧。背面呢？
油纸背面有一弯月牙。我调出磁带盒的照片，把手机贴到纸边。
月牙两端各有一个针孔。连左边那个没扎透的小坑都一样。
底下有两处签名。一处剩了「玛格」两个字，另一处只剩个歪歪扭扭的收笔。
我翻出学生证，对照自己签名的最后一笔。
我：……像我的。可我上个星期才搬来东京。
玛格丽特：这伞哪来的？
我：从家里带来的。妈收拾行李的时候塞给我的。回头问问她。
掏手机时，淡黄色的信封跟着滑了出来。她一爪按住，没让风卷走。
玛格丽特：写给谁的？这几天一直见你带着。
我：明年今天的我。入学那天老师让写的。
我：要是到时候我还活着，希望有人用书包替我占个座。
玛格丽特：靠窗，倒数第二排。
我：……我说过吗？
玛格丽特：没说过。可我记得，窗户关不严。风一吹，桌角那张纸就翻起来。
那天下午，我的确是用笔袋压着信纸写的。
她抬起爪子。信封上那道折痕还好好的，封口也没拆过。
玛格丽特：你刚才是不是想问，我到底是谁？
我：嗯。
玛格丽特：我也想知道。可我已经找得太久了。现在谁给我个说得过去的答案，我恐怕都会信。
我：那就一起看。我们知道什么，能猜到什么，一件件来。
我把信和寄存单并排放在长椅上，打开了线索板。`},end:{title:`留给你的座位`,needs:[`umbrella`],summary:`我给森发出了午饭邀请，和玛格丽特约好明晚一起去找消失的北口。`,script:e=>`@bridge
${h[e.verdict].dialogue}
我在寄存单背面用铅笔写下我们的猜想。她低头看了很久，忽然问我。
玛格丽特：要是查到最后，我跟你想的完全不一样呢？
我：那就把这一页划掉，重写。
玛格丽特：……那你写轻一点。我还想留着这张纸。
@witch
我起身去捡吹到脚边的小票。再一回头，长椅上坐着个白头发的姑娘。
她把我的书包抱到怀里，又放回我刚才坐的地方。
我：怎么又变回人了？
玛格丽特：嘘。这儿有人了。
她指了指书包。我站在长椅前，过了几秒才明白过来。
玛格丽特：给你占的。坐吧，这里也靠窗。
我：哪有窗？
她指了指从我们面前一扇扇掠过的车窗，然后把书包拿开，让我坐下。
我笑出了声。那封一直没敢拿出来给别人看的信，忽然也没那么难为情了。
手机亮了。班群里，森在问谁还有昨天的讲义。
我点开他的头像。打了一遍「明天带给你」，想起在楼梯口吃掉的那盒冷饭，又多写了一行。
我：「中午一起去食堂吗？我带了饭。」
森：「好啊。对了，上回我是不是忘了跟你说？食堂可以带便当的。」
我把屏幕递给她看。她装模作样地看了两遍才肯还我。
${e.coffee===`0`?`玛格丽特：明天少喝点冰咖啡。你灌下去的那一口，我的牙到现在还记得。`:e.coffee===`1`?`玛格丽特：记得给自己买罐热饮。你喜欢的那种柚子茶，北边的机器也有。`:`玛格丽特：明天的便当里，能不能多装两块鱼？`}
我：那你呢？明天放学后，南口见？我们从那儿去找北口。
她没有立刻答应。手指已经开始透光了，影子一点点缩回袖口。
玛格丽特：你写那封信的时候，想过明年拆信的事吗？
我：当时只怕明年还得一个人吃饭。
她低头数了数自己的手指。我等她说下去。
玛格丽特：如果有一天，剩下的日子用一只手就数得过来了呢？`,options:[`把明晚也写进共享日历`,`问她想怎么度过最后一天`],after:e=>e===`0`?`我在日历里敲下「放学后，南口见」，选了每天重复。结束日期填「永不」。
玛格丽特：每天？你周末也上学？
我：周末也可以见面啊。等解开契约了，你自己按取消。
她盯着那个按钮，很久很久。然后用最后一点魔力，给预约加上了提前十分钟的提醒。`:`玛格丽特：想坐一次从起点到终点的电车。不带行李，坐到所有人都下车。
我：一定要等到最后一天吗？
她愣了一下。雨水沿着帽檐连成透明的珠子。
玛格丽特：那就……明天吧。查完北口，剩下的时间归我。`},bell:{place:`station`,title:`站台二重奏`,memory:`隔着袖口的节拍`,summary:`我们学会用敲手腕来传递「在这里」。`,script:()=>`自动售票机每隔一会儿就响一声。第三次响起时，我发现肩头的猫在偷偷打拍子。
我：喜欢这首？
玛格丽特：我在测量间隔。机器每隔八拍漏一拍，简直无法忍受。
我等到那个空缺，用指尖在栏杆上敲了一下。
她偏过头。下一次缺拍，毛茸茸的爪垫落在我手腕上。
一人一猫，替车站值了半分钟的夜班。
我：以后人多听不清，你就敲两下。我知道你在。
玛格丽特：那你也得回两下。不然我怎么知道你知道了？
列车呼啸着开走。隔着袖口，两下。又两下。`},coffee:{place:`store`,title:`贩卖机的温度`,memory:`同一口饮料`,summary:`她记住了我的饮料偏好，也发现契约偶尔会漏过来一点味觉。`,script:()=>`贩卖机吐出两罐饮料。左手一罐冰咖啡，右手一罐热柚子茶。
玛格丽特：人类为什么要把一件事做得这么复杂？
我：第二罐是抽奖送的。你帮我选？
她闭上眼睛，郑重其事地把两只爪子分别搁在两罐上。
玛格丽特：从传热效率分析，你最好先把热的留在这里，让我再测一会儿。`,options:[`拉开冰咖啡`,`替她暖着爪子，喝一口热茶`],after:e=>e===`0`?`我刚喝下一大口，肩头就响起一声惨叫。
玛格丽特：牙！你这人喝东西都不经过舌头的吗？
我把热罐往她怀里塞了塞。她抱着不放，嘴上还念叨着「冰的、无糖、没品位」。
从此每次路过贩卖机，她总能一眼找到那个牌子。`:`热气扑上眼镜。她忽然舔了舔鼻子。
玛格丽特：柚子皮有点苦。后面倒是甜的。
我：你能尝到？
玛格丽特：只有第一口。再喝就没有了。……你很喜欢这个味道吧？
她用爪尖在贩卖机玻璃上，替那格热茶画了一颗小小的星。`},stone:{place:`river`,title:`替河水收信`,memory:`一颗带着体温的石头`,summary:`我们捡到一颗月白色的石子。她把它当作今天的纪念。`,script:()=>`长椅底下躺着一枚扁石子，白得像一颗掉了的乳牙。
我捡起来，侧身，瞄准水面。
玛格丽特：等一下。你们为什么要把好不容易上岸的东西又扔回去？
我：……打水漂。小时候我爸说，跳几下，河就会替你把信送到几条街外。
玛格丽特：那它今天从上游来，肯定也有话要带给你。
我把石子贴到耳朵上。右边是风声，左边是她憋不住的一小声笑。
我：说了。说有人想要它。
她伸出爪子，把那颗石头拨进我胸前的口袋。
玛格丽特：替我保管。我要是忘了今天，你就拿它给我听。`},page:{place:`books`,title:`橱窗里的羽毛`,memory:`书签鉴定师`,summary:`她花了好几分钟鉴定一根羽毛书签，并给出了很高的评价。`,script:()=>`老板把一本厚词典摊在柜台上。一根长长的雉羽从书缝里滑出来。
左。右。左。
一对金色眼睛跟着羽毛，分毫不差地转动。
我：想玩就玩吧。
玛格丽特：它的重心有问题。我有理由怀疑这是一支经过伪装的魔法笔。
老板换了个方向掸灰。她腾空而起，四脚抱住了那支可疑物品。
老板：哎哟，小客人识字吗？那页写的是「自制」。
我：看来不识。
她把羽毛埋进爪子底下，过了好久才传来一句很小的「鉴定完了，手感不错」。`},ribbon:{place:`bridge`,title:`松开的红缎带`,memory:`可以解开的结`,summary:`我给她的缎带打了活结。她允许我靠近那弯月牙。`,script:()=>`天桥上的风把她的缎带吹开了。一枚小月牙从毛里滑出来，撞在栏杆上。
我伸出手，她却缩了一下。
玛格丽特：以前每次有人来摸这里，都是想把它摘走，看看值多少钱。
我收回手，把自己鞋上的蝴蝶结拆给她看。绕一圈，穿过去，轻轻一拉就松开。
我：这个你也能自己解。试试吗？
她没有说话。风过了两趟，一颗小脑袋才慢慢钻到我手指下面。
打好结，我退了一步。她伸爪一拽，缎带立刻开了。
玛格丽特：验证通过。麻烦再来一次。
第二次她没躲。我摸到了月牙背后，一小块比别处更软的白毛。`}};function _(e,t){let n=g[e],r=n.place??`station`,i=n.script(t);if(n.after&&t[e]&&(i+=`
`+n.after(t[e])),e===`end`&&t.end){let e=Object.keys(t).filter(e=>g[e]?.memory);i+=`
@bridge
化身散尽，伞柄落回我手里。晚一班的电车进站了。
${e.length>=3?`她没有跳上栏杆。这一次，她把全身的重量放心地交给了我。`:`她小心地踩上我的肩膀，试了试这个位置能不能坐得稳。`}
${t.bell?`手腕上，轻轻两下。我也回了两下。`:`我把手机收进口袋。心跳一快一慢，终于落在同一拍上。`}
我把约好的时间存进共享日历，给她看邀请栏。
玛格丽特：喂。你日历里那个名字，少写了两个字。
我：玛、格、丽、特……哪里少了？
玛格丽特：小姐。
我笑着补上。手机很轻地震了一下。
「玛格丽特小姐已接受你的邀请。」`}let a=[];for(let e of i.split(`
`)){if(e.startsWith(`@`)){r=e.slice(1);continue}let[,t=``,n]=e.match(/^(?:([^：]{1,6})：)?(.*)$/);a.push({speaker:t,text:n.replace(/^!/,``),flash:n.startsWith(`!`),art:r})}return a}var v={before:{evidence:[`thread`,`split`],title:`在契约之前`,reasoning:`铃响时我们已交换了视线。她在撞车后才结契，光靠契约解释不了这段记忆。`,hint:`把第一次看见对方视角的时刻，跟契约成立的时刻比一比。`},wish:{evidence:[`note`,`echo`],title:`只有我知道的座位`,reasoning:`她接上了信里没念出来的那半句。我们共享的或许还有我独自在教室里的记忆。`,hint:`她接上的那句话，最早被我写在了哪里？`},trace:{evidence:[`tape`,`letter`],title:`北口的两个月牙`,reasoning:`磁带盒和寄存单上的针孔能对上。呼唤她的人可能也知道十七号柜里放了什么。`,hint:`哪两件实物上有一模一样的针孔？`}},y={mirror:[`before`,`wish`],reunion:[`before`,`trace`],archive:[`wish`,`trace`]};function Ce(e){return e.flatMap(e=>{let{clue:t,extra:n}=g[e];return t?n?[t,n]:[t]:[]})}function we(e,t){if(t.length===2)return Object.keys(e).find(n=>e[n].every(e=>t.includes(e)))}var Te=Object.fromEntries(Object.entries(v).map(([e,t])=>[e,t.evidence])),Ee=()=>({version:2,deductions:[],place:void 0,done:[],visited:[],active:`intro`,line:0,answers:{}}),b=(e,t)=>e.done.includes(t),De=e=>[`intro`,`order`,`split`,`end`].filter(t=>b(e,t)).length,x=e=>365-Number(b(e,`order`))-Number(b(e,`split`)),Oe=e=>e.done.filter(e=>g[e].memory),ke=e=>[`初识`,`同行`,`默契`,`信赖`][Math.min(3,Oe(e).length)],S=(e,t)=>!!g[t]&&!b(e,t)&&(t!==`end`||!!e.answers.verdict)&&(g[t].needs??[]).every(t=>b(e,t))&&(t===`intro`||b(e,`intro`)&&!b(e,`end`)),Ae=(e,t)=>Object.keys(g).filter(n=>g[n].place===t&&S(e,n)),je=e=>e===`order`||e===`split`,C={ticket:{prompt:`车票上的油墨全被雨水洗掉了。拖动滑块，让灯光斜着照过票面，找出打票机留下的时间。`,keys:[],solution:[31],hint:`慢慢转到一半左右。看见金色字迹时，先别动。`},order:{prompt:`从出站到事故，按时间先后排列三件证物。`,keys:[`收银小票 · 18:16`,`出站印记 · 18:14`,`求救电话 · 18:17`],solution:[1,0,2],hint:`车票最早。最后一通电话响起时，事故已经发生。`},tape:{prompt:`按旧线的下行音序，唤醒唱机里的磁带。`,keys:[`低`,`中`,`高`],solution:[1,2,0],hint:`燕子从中间出发，先往高处飞，最后落到低处。`},split:{prompt:`目击记录写着「男子从天桥冲下，黑猫在路面」。第三声铃时，按我、她的顺序，各自记得看见了什么？`,keys:[`俯视银边伞面`,`仰望红色伞骨`,`平视车站时钟`],solution:[1,0],hint:`只看两份证词。我的视线贴近路面，她记得从上往下看。`}};function Me(e,t){if(e===`ticket`)return t.length===1&&Math.abs(t[0]-31)<=5;let n=C[e].solution;return t.length===n.length&&n.every((e,n)=>t[n]===e)}function Ne(e,t){e.active||!b(e,`intro`)||b(e,`end`)||(e.place=t,t&&!e.visited.includes(t)&&e.visited.push(t))}function Pe(e,t,n=[]){return e.active||!S(e,t)||g[t].place&&g[t].place!==e.place||t in C&&!Me(t,n)?!1:(e.active=t,e.line=0,!0)}function Fe(e){e.active&&e.active!==`intro`&&(e.active===`end`&&delete e.answers.verdict,delete e.answers[e.active],e.active=void 0,e.line=0)}function Ie(e,t,n=!1){let r=e.active;if(r){if(e.line+1<_(r,e.answers).length)e.line++;else if(g[r].options&&!e.answers[r]){if(t!==0&&t!==1)return;e.answers[r]=String(t),e.line++}else(!je(r)||n)&&(e.done.push(r),e.answers[r]??=`done`,e.line=0,e.active=void 0,je(r)&&(e.place=void 0))}}function w(e){return b(e,`intro`)?b(e,`end`)?`第一幕已完成`:b(e,`umbrella`)?`进入逻辑殿堂，推理她的身份`:b(e,`split`)?`去星见天桥取回蓝伞`:S(e,`split`)?`打开线索板，比对两份证词`:b(e,`tape`)?`分别记录所见 · `+[`mine`,`hers`].filter(t=>!b(e,t)).map(e=>p[g[e].place]).join(`、`):b(e,`score`)?`去灯下书房，按下三声铃`:b(e,`order`)?`去月见坂站查找旧线报站谱`:S(e,`order`)?`打开线索板，还原事故时间线`:`找齐三条时间记录 · `+[`ticket`,`receipt`,`call`].filter(t=>b(e,t)).length+` / 3`:`开学第一天 · 放学回家`}function Le(e,t){if(e.active||!b(e,`umbrella`)||b(e,`end`))return;let n=Ce(e.done),r=we(Te,t);if(r&&v[r].evidence.every(e=>n.includes(e)))return e.deductions.includes(r)||e.deductions.push(r),r}function Re(e,t){let n=we(y,t);return!n||e.active||!b(e,`umbrella`)||b(e,`end`)||!y[n].every(t=>e.deductions.includes(t))?!1:(e.answers.verdict=n,Pe(e,`end`))}function ze(e){e.active||e.done.at(-1)!==`end`||(e.done.pop(),delete e.answers.end,delete e.answers.verdict)}function Be(e){if(!e||e.version!==1&&e.version!==2||e.version===2&&!Array.isArray(e.deductions)||!Array.isArray(e.done)||!Array.isArray(e.visited)||!e.answers||typeof e.answers!=`object`||!Number.isInteger(e.line)||e.line<0)return;if(e.version===1){let t=e.done.includes(`end`)||e.active===`end`,n={...e.answers};return delete n.end,Be({...e,version:2,deductions:[],answers:n,done:e.done.filter(e=>e!==`end`),active:t?void 0:e.active,line:t||!e.active||!g[e.active]?.memory?0:e.line})}let t=Ee();t.active=void 0;for(let n of e.visited){if(!Object.hasOwn(p,n))return;t.visited.includes(n)||t.visited.push(n)}if(e.place===void 0||t.visited.includes(e.place)){t.place=e.place;for(let n of[...e.done,...e.active===void 0?[]:[e.active]]){if(n===`end`){let n=e.answers.verdict;if(!Object.hasOwn(y,n)||!y[n].every(e=>t.deductions.includes(e)))return;t.answers.verdict=n}if(typeof n!=`string`||!Object.hasOwn(g,n)||!S(t,n))return;let r=t.done.length===e.done.length,i=e.answers[n];if(g[n].options&&(i===`0`||i===`1`))t.answers[n]=i;else if(!r&&!g[n].options)t.answers[n]=`done`;else if(!r||i!==void 0)return;if(r){if(e.line>=_(n,t.answers).length||g[n].place&&g[n].place!==t.place)return;t.active=n,t.line=e.line}else if(t.done.push(n),n===`umbrella`){for(let n of e.deductions)if(typeof n!=`string`||!Object.hasOwn(v,n)||!Le(t,v[n].evidence))return}}if(t.deductions.length===e.deductions.length&&(t.active||b(t,`intro`)))return t}}var T,E;function Ve(e){E&&E.gain.setTargetAtTime(e,T.currentTime,.08)}function D(e,t=1.4,n=.1,r=0){if(!T||T.state!==`running`)return;let i=T.currentTime+r,a=T.createOscillator(),o=T.createGain();a.frequency.value=e,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(n,i+.018),o.gain.exponentialRampToValueAtTime(1e-4,i+t),a.connect(o).connect(E),a.start(i),a.stop(i+t)}function He(e){if(!window.AudioContext)return;if(T){T.state===`suspended`&&T.resume();return}T=new AudioContext,E=T.createGain(),E.gain.value=e,E.connect(T.destination);let t=T.createBuffer(1,T.sampleRate*4,T.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*.065-.0325;let r=T.createBufferSource();r.loop=!0,r.buffer=t;let i=T.createBiquadFilter();i.frequency.value=1150,r.connect(i).connect(E),r.start();let a=[[50,57,61,66,69],[47,54,57,62,66],[43,50,57,59,62],[45,52,55,59,61]],o=0;function s(){let e=a[o%4],t=e=>440*2**((e-69)/12);e.forEach((e,n)=>D(t(e),4.6,.068,n*.13)),D(t(e[[4,3,2,3,4,2,3,1][o%8]]+12),2.6,.045,1.52),o%2==0&&D(t(e[3]+12),2,.04,2.34),o++}s(),setInterval(s,3850)}var O=document.querySelector(`main`),k=document.querySelector(`dialog`),A=document.querySelector(`#scene`),Ue=document.querySelector(`output`),j=e=>n(e,{"aria-hidden":`true`}).outerHTML;function M(e,t,n,r=``,i=!1){return`<button data-action="${e}" class="${r}" ${i?`disabled`:``}>${n?j(n):``}${t}</button>`}var N=(e,t,n)=>`<button class="round" aria-label="${t}" title="${t}" data-action="${e}">${j(n)}</button>`,We=0;function Ge(e){Ue.textContent=e,clearTimeout(We),We=window.setTimeout(()=>Ue.textContent=``,3e3)}var Ke=`tokyo-blues.`;function P(e){try{return JSON.parse(localStorage.getItem(Ke+e)??`null`)}catch{return null}}function F(e,t){try{localStorage.setItem(Ke+e,JSON.stringify(t))}catch{Ge(`浏览器无法保存，请检查本地存储权限或空间`)}}function qe(e,t){let n=P(e);return Number.isInteger(n)&&n>=0&&n<=100?Number(n):t}var I={speed:qe(`speed`,65),volume:qe(`volume`,45),mute:!!P(`mute`)},Je=()=>I.mute?0:I.volume/100,L=new Set(Array.isArray(P(`read`))?P(`read`):[]);function R(e){return Be(P(e)?.game)}function z(e=`auto`){B&&F(e,{game:B,time:Date.now()})}var B,V=()=>B,H=()=>_(V().active,V().answers)[V().line],U=()=>B?B.active?H().art:b(B,`end`)?`bridge`:B.place??`map`:`bridge`,Ye=()=>N(`mute`,I.mute?`开启声音`:`静音`,I.mute?ye:ve),Xe=()=>document.fullscreenEnabled?N(`fullscreen`,document.fullscreenElement?`退出全屏`:`全屏`,document.fullscreenElement?oe:ie):``,W=`<i class="spark"></i>`,Ze=`<div class="rule">${W}</div>`,Qe=`<div class="logo"><h1 lang="ja">東京ブルース</h1><div class="english">${W} TOKYO BLUES ${W}</div></div>`;function $e(){let e=!!R(`auto`);return`<div class="title-tools">${Ye()}${Xe()}</div>
    <div class="title-group">${Qe}
      <nav class="home-nav">${[[`new`,`开始游戏`,le],[`continue`,`继续游戏`,ue],[`slots`,`读取存档`,a],[`settings`,`游戏设置`,pe]].map(([t,n,r],i)=>M(String(t),`<span>${n}</span>${j(l)}`,r,(e?i===1:i===0)?`primary`:``,i===1&&!e)).join(``)}</nav>
    </div>
    <div class="edition">${j(se)} 第一幕 <i></i> 雨夜的契约</div>
    <div class="track"><b><i></i><i></i><i></i><i></i><i></i></b> ${I.mute?`静音`:`夜雨 · Nocturne`}</div>`}var et={station:[26,26,_e],store:[47,51,ge],river:[77,29,be],books:[20,76,i],bridge:[79,69,te]};function tt(e){let[t,n,r]=et[e],i=Ae(V(),e),a=i.some(e=>!g[e].memory),o=a?`调查`:i.length?`日常`:V().visited.includes(e)?`已探索`:`可走访`;return`<button class="pin ${a?`gold`:i.length?`blue`:`quiet`}" data-action="visit:${e}" style="--x:${t}%;--y:${n}%">
    <b>${j(r)}</b><span>${p[e]}<small>${o}</small></span></button>`}var nt=()=>b(V(),`umbrella`)?`hall`:S(V(),`order`)?`order`:S(V(),`split`)?`split`:``;function rt(e,t=!1){let n=V().active===`intro`;return`<header>${t?N(`back`,`返回`,c):``}<div class="location"><small>${n?`序章`:`第 `+(366-x(V()))+` 夜`}</small>${e}</div>
  <div class="spacer"></div>${n?``:`<div class="days">${j(se)}<span>契约剩余</span> ${x(V())} 天</div>`}${N(`menu`,`游戏菜单`,ae)}</header>`}function it(){return`<button class="companion" data-action="cat"><i class="portrait ${U()===`witch`?`human`:``}"></i><span>玛格丽特<small>${U()===`witch`?`魔女`:`黑猫`} · ${ke(V())}</small></span></button>`}function at(){let e=V().place,t=e?Object.keys(g).filter(t=>g[t].place===e&&(S(V(),t)||b(V(),t))):[];return`${rt(e?p[e]:`月见坂街区`,!!e)}
    ${M(nt()===`hall`?`hall`:`board`,w(V())+j(l),d,`goal `+(nt()?`ready`:``))}
    ${e?`<section class="nodes"><small>地点探索　/　${t.filter(e=>b(V(),e)).length} · ${t.length}</small>
      ${t.sort((e,t)=>Number(b(V(),e))-Number(b(V(),t))).map(e=>{let t=b(V(),e),n=g[e].memory;return M(t?`history:`+e:`event:`+e,`<span>${g[e].title}<small>${t?`已完成 · 回顾`:n?`日常 · 可选`:`主线 · 调查`}</small></span>${j(l)}`,t?s:n?u:f,t?`quiet`:n?`blue`:`gold`)}).join(``)}
      </section>`:`<div class="pins">${Object.keys(et).map(e=>tt(e)).join(``)}</div>`}
    <footer>${it()}<div class="spacer"></div>
    ${e?M(`map`,`地图`,re):``}${M(`board`,`线索板`,d,nt()?`ready`:``)}${M(`log`,`日志`,ce)}${M(`slots`,`存档`,fe)}</footer>`}var ot=0,G=!1;function st(e){let t=V().active;return t+`/`+e+`/`+_(t,V().answers)[e].text}function ct(){let e=V().active,t=g[e],n=V().line===_(e,V().answers).length-1,{speaker:i,flash:a}=H(),s=n&&t.options&&!V().answers[e]?t.options:void 0,u=n&&je(e),te=u?`休息，前往下一夜 · −1 天`:n?e===`intro`?`展开街区地图`:e===`end`?`第一幕 · 终`:`记录发现`:``;return`${a?`<div class="flash"></div>`:``}${rt(t.title,e!==`intro`)}
  <section class="vn">
    <div class="choices" hidden>${s?.map((e,t)=>M(`choose:`+t,e,he)).join(``)??``}</div>
    <div class="textbox">
      <div class="speaker">${W} ${i||`独白`} <i></i></div>
      <button class="line" data-action="next"><span></span></button>
      <div class="controls">
      ${M(`prev`,`上句`,c,``,!V().line)}
      ${M(`skip`,`跳过已读`,ee,``,!L.has(st(V().line))&&!L.has(st(Math.min(V().line+1,_(e,V().answers).length-1))))}
      ${M(`log`,`日志`,ce)}${e===`intro`?``:M(`cat`,`同行`,o)}
      <div class="spacer"></div>
      ${s?``:M(u?`night`:`next`,te,te?l:r,`advance`)}
      </div>
    </div>
  </section>`}function lt(){clearInterval(ot),G=!1,O.querySelector(`.line span`).textContent=H().text,O.querySelector(`.choices`).hidden=!1,O.querySelector(`.advance`)?.classList.remove(`invisible`),L.add(st(V().line)),F(`read`,[...L])}function ut(){let{text:e,flash:t}=H();if(t&&(D(90,2,.3),D(72,1,.23,.6)),I.speed>=100){lt();return}G=!0,O.querySelector(`.advance`)?.classList.add(`invisible`);let n=0;ot=window.setInterval(()=>{O.querySelector(`.line span`).textContent=e.slice(0,++n),n===e.length&&lt()},Math.max(10,(100-I.speed)*.86))}function dt(){return`<section class="ending"><small>第一幕　 /　完</small><h2>${V().answers.end===`0`?`永不取消的预约`:`坐到世界的终点`}</h2>
  ${Ze}<p>我的推论 · ${h[V().answers.verdict].title}</p><p>契约还剩 ${x(V())} 天。<br>我们的下一站，是消失了十年的北口。</p>
  <p>与玛格丽特留下了 ${Oe(V()).length} 段日常回忆</p>
  ${M(`retry`,`重新推理`,de)}${M(`log`,`章节记录`,a)}${M(`slots`,`存档`,fe)}${M(`title`,`回到标题`,ne)}</section>`}function K(){clearInterval(ot),G=!1;let e=U();if(A.dataset.art!==e){A.dataset.art=e;let t=window.gameArt?.[e]??`./art/`+e+`.webp`;A.style.backgroundImage=`url("`+t+`")`,A.animate([{opacity:.4},{opacity:1}],{duration:480})}let t=B?B.active?`dialogue`:b(B,`end`)?`final`:B.place?`place`:`map`:`home`;document.body.className=t+(I.mute?` muted`:``),O.innerHTML=B?B.active?ct():b(B,`end`)?dt():at():$e(),B?.active&&ut()}function ft(e,t=!1){let n=V().active;Ie(V(),e,t),V().active||(D(659),D(988,1.8,.09,.18),n!==`end`&&Ge(g[n].memory?`共享记忆 · `+g[n].memory:`线索已记录 · `+m[g[n].clue][1])),z(),K()}function q(e,t){k.classList.remove(`hall`),k.innerHTML=`<div class="panel-head"><h2>${e}</h2>${N(`close`,`关闭`,xe)}</div><article>${t}</article>`,k.open||k.showModal(),k.scrollTop=0}function pt(){q(`游戏菜单`,`<p>${Se[De(V())]}${V().active===`intro`?``:` · `+x(V())+` 天`}</p><div class="menu">
  ${M(`slots`,`存档与读档`,fe)}${M(`settings`,`游戏设置`,pe)}
  ${M(`log`,`章节记录`,a)}${M(`board`,`线索板`,d)}
  ${V().active===`intro`?``:M(`cat`,`玛格丽特`,o)}${M(`title`,`回到标题`,ne)}</div>`)}function mt(){q(`游戏设置`,`<p>声音和阅读偏好会保存在这台设备上。</p>
    ${[`speed`,`volume`].map((e,t)=>`<label>${t?`音量`:`文字速度`}<b>${I[e]}</b>
    <input type="range" min="0" max="100" name="${e}" value="${I[e]}"></label>`).join(``)}
    <small>文字速度调至 100 时整句显示。轻触对话可立即显示全文。</small>
    <div class="menu">${M(`mute`,I.mute?`开启声音`:`静音`,I.mute?ye:ve)}${Xe()}</div>
    <p>空格或回车推进对话，Esc 关闭面板或返回。<br>自由走访不消耗天数，只有确认休息才进入下一夜。</p>`)}function ht(){q(B?`存档与读档`:`读取存档`,[`auto`,`1`,`2`,`3`].map(e=>{let t=P(e),n=R(e),r=n?.active?g[n.active].title:n?.place?p[n.place]:`街区地图`;return`<div class="slot"><div>${e===`auto`?`自动存档`:`存档 0`+e}<small>${n?Se[De(n)]+` · `+(b(n,`end`)?`完`:r)+`<br>`+new Date(Number(t.time)).toLocaleString(`zh-CN`):t?`存档不兼容或已损坏`:`暂无记录`}</small></div>
      ${B&&e!==`auto`?M(`save:`+e,`保存`):``}${M(`load:`+e,`读取`,void 0,``,!n)}</div>`}).join(``)+`<p>仅保存在当前浏览器。读取手动存档会替换自动进度。</p>`)}function gt(){let e=V().done.findLast(e=>g[e].clue),t=U()===`witch`;q(`玛格丽特小姐`,`<div class="profile"><i class="portrait ${t?`human`:``}"></i>
  <div>${t?`魔女 · 化身中`:`黑猫`}　/　${ke(V())}<small>生命羁绊 · ${x(V())} 天</small></div></div>
  <blockquote>「${e?m[g[e].clue][3]:`先听我说完。我们还得一起回去呢。`}」</blockquote>
  <p>${w(V())}</p><h3>共享记忆</h3>${Oe(V()).map(e=>M(`history:`+e,g[e].memory,u)).join(``)||`<small>一起经历街区里蓝色标记的日常，留下共同回忆。</small>`}`)}function _t(){return[[[`ticket`,`receipt`,`call`],`order`,`事故时间线`],[[`score`,`tape`],`tape`,`旧线的声音`],[[`mine`,`hers`],`split`,`两份证词`]].map(([e,t,n])=>{if(!e.some(e=>b(V(),e)))return``;let r=e.map(e=>b(V(),e)?m[g[e].clue][1]:`？`);return`<div class="chain ${b(V(),t)?`joined`:``}"><b>${n}</b>
      ${r.map(e=>`<span>${e}</span>`).join(``)}${b(V(),t)?j(s):``}</div>`}).join(``)}function vt(){let e=nt();q(`线索板`,`<p>${w(V())}</p>
  ${e===`hall`?M(`hall`,`进入逻辑殿堂`,d,`cta`,!!V().active):e?M(`event:`+e,e===`order`?`重组时间线`:`比对两份证词`,d,`cta`,!!V().active):``}
  ${_t()}<div class="legend">事实　 /　推测　 /　矛盾　 /　未知</div>
  <div class="cards">${Ce(V().done).reverse().map(e=>{let[t,n,r,i]=m[e];return`<details data-kind="${t}"><summary><small>${t}</small>${n}</summary><p>${r}</p>
      <blockquote>玛格丽特　「${i}」</blockquote></details>`}).join(``)}</div><small>点开卡片查看详情和玛格丽特的批注。</small>`)}var J=[],Y=!1;function X(e=``){let t=V();if(!b(t,`umbrella`)||t.active||b(t,`end`))return;let n=Ce(t.done),r=t.deductions.length,i=Y?we(y,J):void 0,a=i&&h[i],s=Object.keys(v).find(e=>!t.deductions.includes(e)),c=Y?t.deductions:n,l=e=>Y?v[e].title:m[e][1];q(`逻辑殿堂`,`
    <div class="theory-tabs">
      ${M(`hall`,`本周目线索 · `+n.length,f,Y?``:`chosen`)}
      ${M(`deductions`,`小推论 · `+r+` / 3`,d,Y?`chosen`:``,!r)}
    </div>
    <div class="workbench">
      <small>${Y?`选两条小推论，看看它们指向哪一种身份。`:`选两张线索推理，凑齐两条小推论即可组合。`}</small>
      <div class="pair">${[0,1].map(e=>`<span>${J[e]?l(J[e]):`◇`}</span>`).join(j(d))}</div>
      ${e?`<div role="status">${e}</div>`:``}
      ${a?`<h3>${a.title}</h3><p>${a.text}</p>${M(`present`,`把猜想告诉她`,se,`cta`)}`:Y?r<2?M(`hall`,`继续寻找关联`,f):``:M(`infer`,`推理`,me,`cta`,J.length!==2)+(r>=2?M(`deductions`,`组合推论`,d):``)+(s?M(`help`,`提示`,o):``)}
    </div>
    <div class="evidence">${c.map(e=>{let t=J.includes(e),[n,,r]=Y?[`推测`,``,v[e].reasoning]:m[e];return`<button data-action="pick:${e}" data-kind="${n}" aria-pressed="${t}">
        <small>${Y?v[e].evidence.map(e=>m[e][1]).join(` ＋ `):n}</small><strong>${l(e)}</strong><span>${r}</span>
      </button>`}).join(``)}</div>`),k.classList.add(`hall`)}function yt(){let e=V().active;q(`章节记录`,`<p>${w(V())}</p>
    ${V().answers.verdict?`<h3>本幕推论 · ${h[V().answers.verdict].title}</h3>
      <small>${y[V().answers.verdict].map(e=>v[e].title).join(` ＋ `)}</small>
      <p>${h[V().answers.verdict].text}</p>`:``}
    ${e?M(`history:`+e,`当前对话 · `+g[e].title,ue,`cta`):``}
    ${Se.map((e,t)=>{if(t>De(V()))return``;let n=V().done.indexOf([`intro`,`order`,`split`,`end`][t]),r=t?V().done.indexOf([`intro`,`order`,`split`,`end`][t-1])+1:0;return`<h3>${e}</h3>${V().done.slice(r,n===-1?void 0:n+1).map(e=>M(`history:`+e,`<span>${g[e].title}<small>${g[e].summary}</small></span>`,g[e].memory?u:a,`record`)).join(``)}`}).reverse().join(``)}`)}function bt(e){let t=V().active===e,n=V().done.slice(0,t?void 0:V().done.indexOf(e)+1);t&&n.push(e);let r=Object.fromEntries(n.filter(e=>V().answers[e]).map(e=>[e,V().answers[e]]));e===`end`&&(r.verdict=V().answers.verdict);let i=_(e,r);if(r[e]&&g[e].options){let t=_(e,{...r,[e]:``}).length;i.splice(t,0,{speaker:`选择`,text:g[e].options[Number(r[e])],flash:!1,art:`map`})}q(g[e].title,M(`log`,`章节记录`,c)+i.slice(0,t?V().line+1+Number(!!r[e]):void 0).map(e=>`<p>${e.speaker?`<em>${e.speaker}</em>　`:``}${e.text}</p>`).join(``))}var Z,Q=[];function xt(){let{prompt:e,keys:t,solution:n,hint:r}=C[Z];if(Z===`ticket`){Q=[0],q(g.ticket.title,`<p>${e}</p>
      <div class="ticket"><b>月見坂　→　南口</b><hr>片道乗車券　　￥ 180
      <strong>出場　18:14</strong><small>No. 012840 · TSUKIMIZAKA</small></div>
      <label>光照角度 <input name="tilt" type="range" min="0" max="65" value="0"></label>
      ${M(`solve`,`辨认出站时间`,f,`cta`,!0)}
      <details><summary>玛格丽特的提示</summary><p>${r}</p></details>`);return}let i=Q.length===n.length,a=Me(Z,Q);q(g[Z].title,`<p>${e}</p><div class="sequence">${n.map((e,n)=>`<span>${t[Q[n]]??`◇`}</span>`).join(``)}</div>
    <div class="keys">${t.map((e,t)=>M(`key:`+t,e,void 0,``,i)).join(``)}</div>
    <p>${a?`顺利吻合。`:i?`对不上……清空后再试一次。`:Z===`tape`?`旧谱 · 燕子从中间飞向高处，最后低低掠过水面。`:`依次点选上面的证物。`}</p>
    ${a?M(`solve`,`继续调查`,me,`cta`):M(`reset`,`清空`,de)}
    ${a?``:`<details><summary>玛格丽特的提示</summary><p>${r}</p></details>`}`)}function $(e,t){q(`确认操作`,`<p>${e}</p>${M(`close`,`取消`)}${M(t,`确定`,s,`cta`)}`)}function St(){if(k.open)k.close();else if(B){if(B.active&&B.active!==`intro`)return $(`离开将放弃本次尚未完成的对话，之后可重新调查。`,`cancel`);B.place&&!B.active&&!b(B,`end`)?(Ne(B),z(),K()):pt()}}function Ct(e){Ue.textContent=``;let[t,n]=e.split(`:`);switch(He(Je()),[`next`,`prev`,`key`,`mute`,`skip`].includes(t)||D(782,.19,.045),t){case`new`:if(R(`auto`))return $(`新游戏会覆盖自动进度，手动存档和已读记录会保留。`,`start`);case`start`:B=Ee();break;case`continue`:B=R(`auto`);break;case`load`:if(B)return $(`读取后将替换当前进度。`,`read:`+n);case`read`:B=R(n);break;case`save`:if(P(n))return $(`覆盖这个手动存档？`,`write:`+n);case`write`:return z(n),ht();case`title`:B=void 0;break;case`close`:return k.close();case`back`:return St();case`cancel`:Fe(V());break;case`visit`:Ne(V(),n);break;case`map`:Ne(V());break;case`settings`:return mt();case`menu`:return pt();case`slots`:return ht();case`cat`:return gt();case`log`:return yt();case`history`:return bt(n);case`board`:return vt();case`event`:if(n in C)return Z=n,Q=[],xt();Pe(V(),n);break;case`hall`:case`deductions`:return Y=t===`deductions`,J=[],X();case`pick`:{let e=k.scrollTop;J=J.includes(n)?J.filter(e=>e!==n):[...J.slice(-1),n],X(),J.length<2&&(k.scrollTop=e);return}case`help`:{let e=Object.keys(v).find(e=>!V().deductions.includes(e));return X(e?`玛格丽特　「`+v[e].hint+`」`:`三条推论都记下来了。`)}case`infer`:{let e=Le(V(),J);if(!e){let e=Object.values(v).find(e=>e.evidence.some(e=>J.includes(e)));return X(e?`玛格丽特　「`+e.hint+`」`:`这些能帮我们重走当晚的路。关于她的身世，换两张试试。`)}return z(),J=[],D(659),X(`<h3>${v[e].title}</h3><p>${v[e].reasoning}</p>`)}case`retry`:return $(`保留调查和日常记录，回到第三夜重新推理。当前尾声的自动存档将更新。`,`reconsider`);case`reconsider`:return ze(V()),z(),K(),J=[],Y=!0,X();case`present`:return $(`将按你的推论进入第一幕尾声。还想尝试其他推论，可以先手动存档。`,`finish`);case`finish`:if(!Re(V(),J))return X();break;case`reset`:return Q=[],xt();case`key`:return Q.push(Number(n)),D([392,494,659][Number(n)]),xt();case`solve`:Pe(V(),Z,Q);break;case`choose`:return ft(Number(n));case`night`:return ft(void 0,!0);case`next`:return G?lt():O.querySelector(`.choices button`)||O.querySelector(`[data-action=night]`)?void 0:ft();case`prev`:if(V().line){V().line--;let e=V().active;g[e].options&&V().line<_(e,{...V().answers,[e]:``}).length&&delete V().answers[e]}break;case`skip`:{let e=_(V().active,V().answers).length-1;for(;V().line<e&&L.has(st(V().line));)V().line++;break}case`mute`:I.mute=!I.mute,F(`mute`,I.mute),Ve(Je()),k.open&&mt(),B||K();return;case`fullscreen`:document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Ge(`当前浏览器无法全屏`));return}k.close(),z(),K()}document.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`button`)?.dataset.action;n?Ct(n):t===k&&k.close()}),document.addEventListener(`keydown`,e=>{k.open||e.repeat||(e.key===`Escape`&&St(),B?.active&&(e.key===`Enter`||e.key===` `)&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),Ct(`next`)))}),k.addEventListener(`input`,e=>{let t=e.target;if(t.name===`tilt`){let e=t.valueAsNumber;Q=[e];let n=Me(`ticket`,Q),r=k.querySelector(`.ticket`);r.style.setProperty(`--tilt`,e+`deg`),r.style.setProperty(`--shine`,e*1.6+`%`),r.classList.toggle(`lit`,n);let i=k.querySelector(`[data-action=solve]`);i.disabled&&n&&D(659),i.disabled=!n;return}let n=t.name;I[n]=t.valueAsNumber,F(n,I[n]),t.previousElementSibling.textContent=t.value,Ve(Je()),n===`speed`&&I.speed===100&&G&&lt()}),document.addEventListener(`fullscreenchange`,()=>{B||K(),k.open&&mt()}),document.querySelector(`#air`).innerHTML=Array.from({length:44},()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*12}s;animation-duration:${6+Math.random()*8}s"></i>`).join(``),K();