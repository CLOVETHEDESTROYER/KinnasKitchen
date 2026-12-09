const flavors = [
  {name:'Savory',copy:'Deep chile flavor for noodles, dipping, and your next stir-fry.',href:'/shop/laos-chile-paste',link:'Shop Laos Chile Paste'},
  {name:'Tangy',copy:'Sweet, tangy tamarind for dipping, glazing, and a finishing drizzle.',href:'/shop/vegan-tamarind-chile-sauce',link:'Shop Vegan Tamarind Chile Sauce'},
  {name:'Savory mango',copy:'A hint of mango sweetness with chile heat. Spoon it onto tacos or serve with chips.',href:'/shop/vegan-mango-salsa',link:'Shop Vegan Mango Salsa'},
];
export default function FlavorGuide(){return <section className="flavor-guide" aria-labelledby="flavor-title"><div className="flavor-heading"><h2 id="flavor-title">Find your flavor.</h2><p>Choose savory chile paste, tangy tamarind sauce,<br/>or mango salsa with a hint of sweetness.</p></div><div className="flavor-options">{flavors.map((f,i)=><a href={f.href} key={f.name}><span className="flavor-number">0{i+1}</span><h3>{f.name}</h3><p>{f.copy}</p><span className="flavor-link">{f.link} <span aria-hidden="true">↗</span></span></a>)}</div></section>}
