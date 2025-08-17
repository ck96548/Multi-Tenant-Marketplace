import React from 'react'
import  {Sheet,SheetContent, SheetHeader , SheetTitle }  from "@/components/ui/sheet"
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';

interface NavbarItem{
    href: string;
    isActive?: boolean;
    children?: React.ReactNode;
}

interface Props{
    items: NavbarItem[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

function NavbarSidebar({ items, open, onOpenChange }: Props) {
  return (
   <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="left"
        className='p-0 transition-none'
        >
        <SheetHeader className='p-4 border-b'>
            <div>
                <SheetTitle className='text-2xl font-semibold'>Menu</SheetTitle>
            </div>
        </SheetHeader>
        <ScrollArea className='flex flex-col h-full overflow-y-auto pb-2'>
            {
                items.map((item) => (
                    <Link key={item.href} href={item.href}>
                        <span
                            className='w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium'
                            onClick={() => onOpenChange(false)}
                        >
                            {item.children }
                        </span>
                    </Link>
                ))
            }

            <div className='flex flex-col gap-y-2 mt-4'>
                <Link href={"/sign-in"}>
                    <span className='w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium' onClick={() => onOpenChange(false)}>
                        Login
                    </span>
                </Link>
                <Link href={"/sign-up"}>
                    <span className='w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium' onClick={() => onOpenChange(false)}>
                        Start Selling 
                    </span>
                </Link>
            </div>
        </ScrollArea>
      </SheetContent>
   </Sheet>
  )
}

export default NavbarSidebar