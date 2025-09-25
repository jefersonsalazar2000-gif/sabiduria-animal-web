export function Card({className='',children}){return <div className={'rounded-2xl bg-white '+className}>{children}</div>}
export function CardHeader({className='',children}){return <div className={className}>{children}</div>}
export function CardContent({className='',children}){return <div className={className}>{children}</div>}
export function CardTitle({className='',children}){return <h3 className={'font-bold '+className}>{children}</h3>}
