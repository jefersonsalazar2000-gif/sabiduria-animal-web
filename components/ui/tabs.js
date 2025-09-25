import React from 'react';
export function Tabs({value,onValueChange,children}){return <div data-tabs>{React.Children.map(children,child=>React.cloneElement(child,{value,onValueChange}))}</div>}
export function TabsList({className='',children}){return <div className={'flex gap-2 '+className}>{children}</div>}
export function TabsTrigger({value,onValueChange,children}){return <button onClick={()=>onValueChange&&onValueChange(value)} className='px-3 py-1 rounded-xl bg-white/80 hover:bg-white shadow text-sm'>{children}</button>}
