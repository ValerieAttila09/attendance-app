import Image from "next/image"
import { Button } from "../ui/button"
import { Menu } from "lucide-react"

const Navbar = () => {
  return (
    <div className='w-full h-auto fixed z-50 bg-white top-0 border-b border-neutral-200'>
      <nav className="flex items-center justify-between p-3">
        <div className="flex items-center gap-2">
          <Image src={'/next.svg'} alt="logo" width={50} height={50} className="h-4 w-auto"/>
        </div>
        <div className="hidden md:flex items-center gap-2"></div>
        <div className="md:hidden flex items-center gap-2">
          <Button className="" variant={'outline'}>
            <Menu className="w-4 h-4 text-neutral-800"/>
          </Button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar