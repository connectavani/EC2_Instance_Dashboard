export default function BaseLayout() {


  return (
    // <AuthResolver>
    //   <SidebarProvider>
    //     <AppSidebar />
    //     <SidebarInset>
    //       <header className='flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12'>
    //         <div className='flex items-center gap-2 px-4 justify-between w-full'>
    //           <div className='flex items-center gap-2 px-4'>
    //             <SidebarTrigger className='-ml-1' />
    //             <Separator orientation='vertical' className='mr-2 h-4' />
    //             <BreadcrumbList>
    //               {breadcrumbs.map((item, index) => (
    //                 <div key={index} className='flex items-center'>
    //                   <BreadcrumbItem>
    //                     {item.href ? (
    //                       <BreadcrumbLink href={item.href}>
    //                         {item.label}
    //                       </BreadcrumbLink>
    //                     ) : (
    //                       <BreadcrumbPage>{item.label}</BreadcrumbPage>
    //                     )}
    //                   </BreadcrumbItem>
    //                   {index < breadcrumbs.length - 1 && (
    //                     <BreadcrumbSeparator className='hidden md:block' />
    //                   )}
    //                 </div>
    //               ))}
    //             </BreadcrumbList>
    //           </div>
    //           {/* <div className='flex flex-col '>
    //             <div className=''>
    //               <div className=''>
    //                 <label htmlFor=''>Year :</label>
    //                 <select
    //                   className='border rounded px-2 py-1 text-sm'
    //                   value={selectedYear}
    //                   onChange={(e) => setSelectedYear(Number(e.target.value))}
    //                 >
    //                   {years.map((year) => (
    //                     <option key={year} value={year}>
    //                       {year}-{String((year + 1).toString().slice(-2))}{' '}
    //                     </option>
    //                   ))}
    //                 </select>
    //               </div>
    //               <div className=''>
    //                 <LogOut onClick={onLogoutClick} />
    //               </div>
    //             </div>
    //           </div> */}
    //           <div className='flex items-center justify-between '>
    //             {loginUser?.roleName === ADMIN && (
    //               <div className='flex items-center gap-2'>
    //                 <label htmlFor='year' className='font-medium'>
    //                   Year:
    //                 </label>
    //                 <select
    //                   id='year'
    //                   className='border rounded px-3 py-1 text-sm'
    //                   value={selectedYear}
    //                   onChange={(e) => setSelectedYear(Number(e.target.value))}
    //                 >
    //                   {years.map((year) => (
    //                     <option key={year} value={year}>
    //                       {year}-{String((year + 1).toString().slice(-2))}
    //                     </option>
    //                   ))}
    //                 </select>
    //               </div>
    //             )}
    //             <div className=''>
    //               <button
    //                 onClick={onLogoutClick}
    //                 className='p-2 hover:bg-gray-100 rounded'
    //               >
    //                 <LogOut className='w-5 h-5 text-gray-700' />
    //               </button>
    //               <span className='absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 text-xs bg-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
    //                 Logout
    //               </span>
    //             </div>
    //           </div>
    //         </div>
    //       </header>
    //       <div className='flex flex-1 flex-col gap-4 p-4 pt-0'>
    //         <div className='min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min'>
    //           <Outlet />
    //         </div>
    //       </div>
    //     </SidebarInset>
    //   </SidebarProvider>
    // </AuthResolver>

    <div>
      baselayout
    </div>
  );
}
