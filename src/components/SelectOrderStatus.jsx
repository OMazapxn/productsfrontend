import OrderStatus from './OrderStatus';

function SelectOrderStatus({status, onChange}) {
  const selectOptions = [
    { label: 'Recibido', value: 'received' },
    { label: 'Confirmado', value: 'confirmed' },
    { label: 'Cancelado', value: 'cancelled' },
    { label: 'Entregado', value: 'delivered'},
  ]

  return (
    <div className="relative flex select text-xs">
      <div className="flex items-center space-x-3 mb-4">
        <select
          value={status}
          onChange={(e) => { onChange(e.target.value) }} //Avisamos el nuevo estatus
          className="flex-1 py-1 bg-transparent focus:outline-none"
        >
        {selectOptions.map((option) => (
            <option key={option.value} value={option.value}>
                {option.label}
            </option>
        ))}
        </select>
        <OrderStatus status={status} showLabel={false} />
      </div>
    </div>
  )
}

export default SelectOrderStatus
