const Navbar = () => {
    return (
        <header className='flex px-3 py-2 gap-1 border-b-2 border-gray-300'>
            <div className='w-12 h-12'>
                <img className='w-full h-full' src='note.png' alt='logo'/>
            </div>
            <h1 className='text-indigo-800 text-4xl font-bold'>QuickNotes</h1>
        </header>
    )
}
export default Navbar
