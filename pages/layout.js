import Navbar from './Navbar'
import Blog from './Blog'
 
export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Blog />
    </>
  )
}