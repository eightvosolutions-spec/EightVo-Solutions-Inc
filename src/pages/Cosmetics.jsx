import React from 'react'
import { Link } from 'react-router-dom'
import { PageBanner, CallToAction } from '../components/BrandContent'
import useDocumentTitle from '../utils/useDocumentTitle'
export default function Cosmetics(){
  useDocumentTitle('BeautyDoor')
  const points=[['35% off everything','Every product in the shop is 35% off, every day. Prices are shown in Canadian dollars.'],['Free delivery over $100','Spend $100 or more after your discount and delivery is free. Delivering within Canada.'],['Japan and Korea','Hair care from Fino and Tsubaki, and skin care and sun care from Beauty of Joseon.']]
  return <div className="ev-page"><PageBanner image="/images/banner-cosmetics.jpg" alt="BeautyDoor hair care and skin care products"/><section className="ev-wrap ev-page-intro"><span className="ev-eyebrow">PRODUCTS · BEAUTYKART</span><h1>Glossy hair.<br/><em>Glowing skin.</em></h1><p>BeautyDoor brings Japanese hair care and Korean skin care to Canada. Browse the full range below, or open the shop in its own window.</p><div className="ev-actions"><a className="ev-button ev-primary" href="/beautykart/" target="_blank" rel="noopener">Open the full shop <span aria-hidden="true">↗</span></a><Link className="ev-text-link" to="/products">All products →</Link></div></section><section className="ev-wrap ev-section"><div className="ev-cards">{points.map(([a,b])=><article className="ev-card" key={a}><h3>{a}</h3><p>{b}</p></article>)}</div></section><section className="ev-wrap ev-section" aria-label="BeautyDoor shop"><iframe title="BeautyDoor shop" src="/beautykart/" loading="lazy" style={{width:'100%',height:'min(900px,90vh)',minHeight:560,border:'1px solid var(--ev-line, rgba(0,0,0,.12))',borderRadius:12,background:'#fff'}}/></section><CallToAction/></div>
}
