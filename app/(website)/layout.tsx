import Header from '@/components/layout/Header';import Footer from '@/components/layout/Footer';import WaFab from '@/components/layout/WaFab'
export default function SiteLayout({children}:{children:React.ReactNode}){return <><Header/><main id="main">{children}</main><Footer/><WaFab/></>}
