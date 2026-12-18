const course=(prefix,label,ids)=>[{type:'category',label,collapsible:false,items:ids.map(id=>prefix+'/'+id)}];
module.exports={
 rl:course('rl','협력 강화학습',['scenario','setup','grid','agents','rewards','training','results']),
 g1:course('g1','G1 휴머노이드 검측',['mission','practice','policy','learn','unity','ppo','report'])
};
