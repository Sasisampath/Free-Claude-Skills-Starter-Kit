import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title:'Build better Claude Skills | JazzHQ All That Jazz',
 description:'A free, practical Claude Skills starter kit from JazzHQ. Learn the principles, explore reusable business examples, and download ready-to-edit SKILL.md files.',
 robots:{index:false,follow:false},
 icons:{icon:'/assets/jazzhq.svg'},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
