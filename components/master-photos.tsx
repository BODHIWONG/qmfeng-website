const main=[
 {src:"/images/master-office-luopan.jpg",alt:"黄启明老师在新加坡办公室持罗盘",cap:"黄启明老师 · 企业与居家风水咨询"},
 {src:"/images/client-shop-visit.jpg",alt:"黄启明老师在店内与客户合影",cap:"客户到店咨询 · 案例信任"},
 {src:"/images/bni-singapore.jpg",alt:"黄启明老师参加BNI新加坡商业活动",cap:"BNI 商业网络活动"},
 {src:"/images/master-study-luopan.jpg",alt:"黄启明老师在书房研读罗盘",cap:"关于启明 · 研习与传承"},
 {src:"/images/sian-chay-charity.jpg",alt:"黄启明老师参与善济慈善中心活动",cap:"善济慈善 · 社区公益"},
 {src:"/images/sian-chay-award.jpg",alt:"黄启明老师在善济活动现场",cap:"善济慈善活动现场"},
];
const community=["/images/community-1.jpg","/images/community-2.jpg","/images/community-3.jpg"];
export default function MasterPhotos(){return(<section className="mx-auto max-w-6xl px-4 py-12"><h2 className="mb-2 text-center text-2xl font-semibold">黄启明老师 · 实地与日常</h2><p className="mb-8 text-center text-sm opacity-80">真实照片：咨询、商业活动与社区公益。</p><div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">{main.map(p=>(<figure key={p.src} className="overflow-hidden rounded-xl border"><img src={p.src} alt={p.alt} loading="lazy" className="brand-photo aspect-[4/5] w-full object-cover"/><figcaption className="p-3 text-sm">{p.cap}</figcaption></figure>))}</div><h3 className="mb-2 mt-10 text-center text-lg font-semibold">社区活动</h3><p className="mb-4 text-center text-xs opacity-70">社区活动合影，仅记录参与，不代表任何官方背书。</p><div className="mx-auto grid max-w-2xl grid-cols-3 gap-3">{community.map((s,i)=>(<img key={s} src={s} alt={`黄启明老师社区活动合影${i+1}`} loading="lazy" className="brand-photo aspect-[3/4] w-full rounded-lg object-cover"/>))}</div></section>)}
