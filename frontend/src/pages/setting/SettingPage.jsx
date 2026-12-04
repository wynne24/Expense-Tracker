import { save, load } from '../../utils/localStorage'
import { fakeAccounts } from '../../data/FakeData'

export function SettingPage() {

  return (
    <>
      <title>Settings</title>

      <main>
        <div className="page-title">
          <h1>Settings</h1>
          <p>Need to adjust something? you're in the right place!😉</p>
        </div>

        <div className="card">
          <button onClick={() => localStorage.clear()}>
            Clear
          </button>
          <button onClick={save('accounts', fakeAccounts)}>
            Fake Data
          </button>
        </div>
      </main>
    </>
  );
}