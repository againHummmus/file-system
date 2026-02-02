
export default function File({ file, active, onClick }: FileProps) {
    return (
        <div
            onClick={() => onClick(file)}
            className={`flex items-center p-1 pl-4 transition-colors cursor-pointer select-none
      ${active ? 'bg-active-bg text-white' : 'text-muted hover:bg-hover-bg'}`}
        >
            <span className={`text-[10px] mr-2 font-bold ${file.extension === 'tsx' ? 'text-accent-blue' : 'text-accent-orange'}`}>
                {file.extension?.toUpperCase()}
            </span>
            <span className="text-sm">{file.name}.{file.extension}</span>
        </div>)
}