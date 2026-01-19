import { Button } from '@/components/atoms/Button'

type Props = {
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmContent({ onConfirm, onCancel }: Props) {
  return (
    <>
      <h2 className="text-lg font-semibold text-slate-900 mb-2">
        Eliminar post
      </h2>
      <p className="text-slate-700 mb-6">
        ¿Estás seguro que querés eliminar este post?
      </p>
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancelar</Button>
        <Button variant="danger" onClick={onConfirm}>
          Eliminar
        </Button>
      </div>
    </>
  )
}
