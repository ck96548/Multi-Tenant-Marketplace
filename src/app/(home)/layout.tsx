
import Navbar from './Navbar';
import Footer from './footer';

interface LayoutProps {
  children: React.ReactNode;    
}

const Layout = ({children}:LayoutProps) => {
  return (
    <div className='flex flex-col min-h-screen '>
        <Navbar/>
        <div className='flex-1 bg-[#f4f4f0]'>
            {children}
        </div>

        <Footer/>
    </div>
  )
}

export default Layout