import React from 'react'
import { SidebarTrigger } from '../ui/sidebar'
import { Separator } from '../ui/separator'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb'
import { Loader2 } from 'lucide-react'

type Props = {
    prevLinkName?:string,
    prevLinkUrl?:string,
    currentName?:string,
    isLoading?:boolean
}

const PaginationHeader = ({prevLinkName, prevLinkUrl, currentName, isLoading}: Props) => {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
        <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href={prevLinkUrl}>
                {isLoading  ? (
                    <div className="w-full flex justify-center ">
                        <Loader2 className="animate-spin w-4" />
                    </div>
                ): (
                    <p>{prevLinkName}</p>
                    
                )}
                    
                </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                <BreadcrumbPage>{currentName}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
            </Breadcrumb>
        </div>
    </header>
  )
}

export default PaginationHeader