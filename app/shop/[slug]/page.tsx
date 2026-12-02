import {getStoreProducts} from '../../lib/catalog-prices';
export const dynamic='force-dynamic';
import ProductPurchase from '../../components/product-purchase';
import { squareConfig } from '../../lib/square';
import { notFound } from 'next/navigation';
import PageShell from '../../components/page-shell';
import { Breadcrumbs, StructuredData } from '../../components/structured-data';
import { products, productPath, recipePath, money } from '../../lib/products';
import { absoluteUrl, pageMetadata } from '../../lib/seo';
import { orderingUrl, hasOnlineOrdering, productBuyLink } from '../../lib/ordering';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const p=products.find(p=>p.slug===slug);if(!p)return {};return pageMetadata({title:`${p.displayName}, ${p.size} | Kinna’s Kitchen`,description:`Shop ${p.displayName}, made in small batches in New Mexico. ${p.short} Choose your heat level and order online.`,path:productPath(p),image:p.image});}
export default async function ProductPage({params}:Props){
  const {slug}=await params;const p=products.find(p=>p.slug===slug);if(!p)notFound();const priced=await getStoreProducts();const current=priced.find(x=>x.id===p.id)!;const square=squareConfig();const buyLink=productBuyLink(p.slug);
  return <PageShell><Breadcrumbs items={[{name:'Shop',path:'/shop'},{name:p.displayName,path:productPath(p)}]}/>
    <StructuredData data={{'@context':'https://schema.org','@type':'Product','@id':absoluteUrl(productPath(p)+'#product'),name:p.displayName,description:p.short,image:absoluteUrl(p.image),url:absoluteUrl(productPath(p)),brand:{'@type':'Brand',name:'Kinna’s Kitchen'},category:'Chile pastes, sauces and salsa'}}/>
    <article className="single-product"><div className="single-product-photo"><img src={p.image} srcSet={`${p.imageSmall} 600w, ${p.image} 1254w`} sizes="(max-width:600px) 88vw, 42vw" alt={p.displayName+' jar'} width="1254" height="1254" fetchPriority="high"/></div><div className="single-product-copy"><p className="eyebrow">{p.vegan?'PLANT-BASED · ':''}{p.size} · NEW MEXICO MADE</p><h1>{p.displayName}</h1><p className="detail-price">{money(current.price)}</p>{p.intro.map(t=><p key={t}>{t}</p>)}<div className="heat-list"><b>Available heat levels</b><p>{p.spices.join(' · ')}</p></div>{square.enabled?<><ProductPurchase product={current}/><p className="fine-print">{square.environment==='sandbox'?'Test checkout only. Real payments are not enabled yet.':'Pay securely with Square.'} Choose $9.99 delivery or free local pickup. Pickup time and location are arranged after ordering. Sales tax is added at checkout. Always check the current label for ingredients and allergens.</p></>:<><a className="button primary full" href={buyLink||orderingUrl}>{buyLink?'Buy now with Square':hasOnlineOrdering?'Continue to Square':'Ask us about ordering'}</a><p className="fine-print">Contact us for current availability and delivery options. Always check the current label for ingredients and allergens.</p></>}<a className="text-link" href={recipePath(p)}>Make {p.recipeTitle.toLowerCase()} →</a></div></article>
    <aside className="pantry-note"><p className="eyebrow">COOK WITH KINNA’S</p><h2>How to use {p.displayName}.</h2><p>{p.slug==='vegan-mango-salsa'?'Spoon it onto tacos, serve with tortilla chips, or add it to grilled vegetables.':p.slug==='vegan-tamarind-chile-sauce'?'Serve as a dip for spring rolls, brush onto tofu or vegetables, or drizzle over noodles.':'Stir a little into noodles, add it to a marinade, or serve as a dip. Start with a small spoonful and add more to taste.'}</p>{p.slug.includes('paste')?<a className="text-link" href="/guides/how-to-use-chile-paste">Read our guide to using chile paste →</a>:<a className="text-link" href={recipePath(p)}>Try {p.recipeTitle.toLowerCase()} →</a>}</aside>
    <section className="related-products"><p className="eyebrow">MORE FROM OUR PANTRY</p><h2>Find your next <em>favorite.</em></h2><div className="related-grid">{products.filter(x=>x.id!==p.id).map(x=><a href={productPath(x)} key={x.id}><img src={x.imageSmall} alt={x.displayName+' jar'} width="600" height="600" loading="lazy"/><h3>{x.displayName}</h3><p>{x.short}</p></a>)}</div></section>
  </PageShell>;
}
