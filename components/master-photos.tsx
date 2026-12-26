"use client";
import { useLanguage } from "@/contexts/language-context";
const main=[
 {src:"/images/client-shop-visit.jpg",alt:"黄启明老师在店内与客户合影",cap:"客户到店咨询 · 案例信任",en:"Client consultation at the shop"},
 {src:"/images/bni-singapore.jpg",alt:"黄启明老师参加BNI新加坡商业活动",cap:"BNI 商业网络活动",en:"BNI business networking"},
 {src:"/images/sian-chay-charity.jpg",alt:"黄启明老师参与善济慈善中心活动",cap:"善济慈善 · 社区公益",en:"Sian Chay charity · Community service"},
 {src:"/images/sian-chay-award.jpg",alt:"黄启明老师在善济活动现场",cap:"善济慈善活动现场",en:"Sian Chay charity event"},
 {src:"/images/villa-exterior.jpg",alt:"新加坡别墅外观风水勘察",cap:"别墅外观 · 居家风水勘察",en:"Residential Feng Shui site visit"},
 {src:"/images/shop-door-client.jpg",alt:"黄启明老师在店门口与客户合影",cap:"客户合影 · 到店咨询",en:"Client consultation at the shop"},
 {src:"/images/shop-client-red.jpg",alt:"黄启明老师在店内与客户合影",cap:"客户合影 · 店内咨询",en:"Client consultation indoors"},
 {src:"/images/luopan-closeup.jpg",alt:"奇门遁甲罗盘特写",cap:"奇门罗盘 · 专业工具",en:"Qimen compass · Professional tool"},
 {src:"/images/toastmasters-award.jpg",alt:"黄启明老师获Toastmasters感谢状",cap:"Toastmasters 感谢状",en:"Toastmasters recognition"},
 {src:"/images/sian-chay-lecture.jpg",alt:"黄启明老师善济讲座合影",cap:"善济讲座 · 公益分享",en:"Sian Chay community talk"},
 {src:"/images/lecture-hall.jpg",alt:"黄启明老师讲座全场",cap:"讲座现场 · 知识分享",en:"Public lecture"},
 {src:"/images/temple-lecture.jpg",alt:"黄启明老师佛堂讲课",cap:"佛堂讲课 · 文化传承",en:"Cultural sharing at a temple"},
];
const community=["/images/community-1.jpg","/images/community-2.jpg","/images/community-3.jpg","/images/community-4.jpg"];
export default function MasterPhotos(){const {t}=useLanguage();return(<section id="activities" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 text-[#F5F2EC]"><h2 className="mb-2 text-center text-2xl font-semibold">{t("黄启明老师 · 实地与日常","Huang Qiming · In practice and in the community")}</h2><p className="mb-8 text-center text-sm opacity-80">{t("真实照片：咨询、商业活动与社区公益。","Photographs from consultations, business events and community service.")}</p><div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">{main.map(p=>(<figure key={p.src} className="overflow-hidden rounded-xl border"><img src={p.src} alt={t(p.alt,p.en)} loading="lazy" className="brand-photo aspect-[4/5] w-full object-cover"/><figcaption className="p-3 text-sm">{t(p.cap,p.en)}</figcaption></figure>))}</div><h3 className="mb-2 mt-10 text-center text-lg font-semibold">{t("社区活动","Community events")}</h3><p className="mb-4 text-center text-xs opacity-70">{t("社区活动合影，仅记录参与，不代表任何官方背书。","Community photographs document participation and do not imply official endorsement.")}</p><div className="mx-auto grid max-w-2xl grid-cols-4 gap-3">{community.map((s,i)=>(<img key={s} src={s} alt={t(`黄启明老师社区活动合影${i+1}`, `Huang Qiming at a community event ${i+1}`)} loading="lazy" className="brand-photo aspect-[3/4] w-full rounded-lg object-cover"/>))}</div></section>)}
