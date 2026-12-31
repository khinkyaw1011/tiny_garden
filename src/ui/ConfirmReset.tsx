import { useGarden } from '../game/store'
import { Modal } from './Modal'

export function ConfirmReset({ onClose, onNew }: { onClose: () => void; onNew: () => void }) {
  const reset = useGarden((s) => s.reset)
  return (
    <Modal labelledBy="reset-title" onClose={onClose}>
      <h2 id="reset-title">Start a new garden?</h2>
      <p>Your plants on every island, your coins and your album will be deleted. You cannot undo this.</p>
      <div className="modal-actions">
        <button type="button" className="main-button" onClick={onClose}>Keep my garden</button>
        <button
          type="button"
          className="main-button is-danger"
          onClick={() => {
            reset()
            onNew()
          }}
        >
          Delete and start over
        </button>
      </div>
    </Modal>
  )
}
