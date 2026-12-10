function ConfirmModal( { isOpen, onClose, onConfirm, title, text, btnCancel, btnAccept } ) {
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/50'
      onClick={onClose}>
      <div className='bg-black rounded-lg shadow-xl max-w-md w-full'
        onClick={ (e)=> e.stopPropagation() }>
        <div className='flex p-4'>
          <div className='relative'>
            <h3 className='text-lg font-semibold text-white'>{title}</h3>
            <div>
              <p className='text-sm text-gray-300'>
                {text}
              </p>
            </div>
          </div>
        </div>
        {/* Botones del modal */}
        <div className='bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6'>
          <button type="button" onClick={onConfirm}
            className='inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-500 sm:ml-3 sm:w-auto'>
            {btnAccept}
          </button>
          <button type="button" onClick={onClose}
            className='mt-3 inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto'>
            {btnCancel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
