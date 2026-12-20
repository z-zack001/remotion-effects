// labels 为按画面分组的可编辑文字。流程图先列五个节点（从左上折返至左下），
// 第 6 项为合并后的节点，之后是弧线短句、英文标题、各节点英文副题。
const nodes = ['被小三','发生关系','怀孕事实','身心承受巨大痛苦','法院判决男方赔偿','主观上的精神损害'];
const lines = ['EXTRAMARITAL AFFAIR','SEXUAL RELATIONS','PREGNANCY','EMOTIONAL DISTRESS','COMPENSATION','EMOTIONAL HARM'];
const chart = (tag='',en='THE REASONING OF THE COURT') => [...nodes, tag,en,...lines];
const doc = ['裁判日期　2020. 05. 07','审 理 法 院','案　　　 号','案　　　 由　人格权纠纷','诉讼代理人','经审理查明','本院认为','民事判决书'];
const paper = ['典型案例','人格权保护','典型案例','受害方错误处分权利','人格权益受损'];
const rights = ['生命权','身体权','健康权','人格尊严','名誉权','其他权益','RIGHTS OF THE PERSON','LIFE','BODY','HEALTH','PERSONAL DIGNITY','REPUTATION','OTHER RIGHTS'];
const person = ['隐瞒','被小三','人格尊严受损'];
const boardTitle = '裁判说理逻辑';
const consensus = '司法共识';
const caseChart = () => [...chart('','JUDICIAL CONSENSUS'), ...paper];
const qChart = () => [...chart('性自主权利'), '典型案例', boardTitle, '法院会支持吗'];
const frame = (title,subtitle,labels,seconds) => ({title,subtitle,labels,seconds});
export default {
  13: frame(boardTitle,'这判决是在 2020 年做出的',[...chart(),...doc],2.6),
  14: frame(boardTitle,'法院的裁判说理逻辑',[...chart(),...doc],4),
  15: frame(boardTitle,'如果她没有怀孕呢',[...chart(),...doc],3),
  16: frame(boardTitle,'法院还会判决赔偿吗',[...chart(),...doc],2.5),
  24: frame('典型案例','2025 年 3 月，发布了一批典型案例',paper.slice(1),3.8),
  25: frame(consensus,'需要承担侵权责任',caseChart(),2.2),
  26: frame(consensus,'侵害人格权的责任如何认定',caseChart(),2.4),
  32: frame(boardTitle,'进而认定侵犯人格权',[...chart('性自主权利'), '典型案例'],3.3),
  33: frame('如果去起诉','法院会支持她吗',qChart(),3.7),
  34: frame('如果去起诉','',qChart(),2.5),
  36: frame('人格权','这本身包含了人格尊严的权利',rights,3.6),
  37: frame('人格权','当然会导致她的人格尊严受损',[...rights,...person],4),
  38: frame('精神折磨','并在精神上客观造成一定的伤害',['HURT','人格权',...rights,...person],2.6),
  39: frame(boardTitle,'我们认为一个行为侵权',[...chart(),'精神折磨','HURT'],3.6),
  40: frame(boardTitle,'例如造成了怀孕的事实',[...chart(),'精神折磨','HURT'],3.8),
  41: frame(boardTitle,'单纯的主观精神损害会被法律支持吗',[...chart(),'精神折磨','HURT'],3.4),
  42: frame('没有发生性关系的「被小三」','',[...chart(),'精神折磨','HURT',boardTitle,'会被法院支持吗','性关系'],3.5),
};
