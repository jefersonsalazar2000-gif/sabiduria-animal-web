import React from 'react';
export function Select({value,onValueChange,children}){return <div data-select>{React.Children.map(children,child=>React.cloneElement(child,{value,onValueChange}))}</div>}
export function SelectTrigger({className='',children}){return <div className={className}>{children}</div>}
export function SelectValue({placeholder}){return <span>{placeholder}</span>}
export function SelectContent({children}){return <div className='rounded-2xl bg-white p-2 shadow'>{children}</div>}
export function SelectItem({value,children,onValueChange}){return <div className='px-3 py-2 rounded-xl hover:bg-black/5 cursor-pointer' onClick={()=>onValueChange&&onValueChange(value)}>{children}</div>}
