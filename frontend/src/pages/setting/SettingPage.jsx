import { SunMoon, Sun, Moon, Bolt, Bell, Database } from 'lucide-react'
import './SettingPage.css'

export function SettingPage({ theme, toggleTheme, clearAppData, loadDemoData }) {

  return (
    <>
      <title>Settings</title>

      <main className='setting-page'>
        <div className="page-title">
          <h1>Settings</h1>
          <p>Need to adjust something? you're in the right place!😉</p>
        </div>

        <div className='list-container'>
          <div className="container setting-container">
            <div className='flex-box-col'>
              <div className='flex-box title'>
                <SunMoon />
                <p>Theme</p>
              </div>
              <div className='flex-box'>
                <button style={{backgroundColor: theme === 'light' && 'var(--btn-hover)'}}
                  onClick={toggleTheme}>
                  <Sun />
                  Light
                </button>
                <button style={{backgroundColor: theme === 'dark' && 'var(--btn-hover)'}}
                  onClick={toggleTheme}>
                  <Moon />
                  Dark
                </button>
              </div>
            </div>
          </div>
        </div>


        {/* <div className="container">
          <div className='flex-box-col'>
            <div className='flex-box title'>
              <Bolt />
              <p>Edit</p>
            </div>
            <div className='flex-box'>
              <button>Accounts</button>
              <button>Transactions</button>
              <button>Goals</button>
            </div>
          </div>
        </div> */}

        {/* <div className="container">
          <div className='flex-box-col'>
            <div className='flex-box title'>
              <Bell />
              <p>Notification</p>
            </div>

            <div className='flex-box content'>
              <div className='flex-box-col'>
                <p>Deadline alert:</p>
                
                <div className='flex-box'>
                  <input type="radio" name='deadline' />
                  1 day left
                </div>
                <div className='flex-box'>
                  <input type="radio" name='deadline' />
                  1 week left
                </div>
                <div className='flex-box'>
                  <input type="radio" name='deadline' />
                  1 month left
                </div>
              </div>

              <div className='flex-box'>
                <div className='flex-box-col'>
                  <p>Succeed alert:</p>
                  
                  <div className='flex-box'>
                    <input type="radio" name='succeed' />
                    5% left
                  </div>
                  <div className='flex-box'>
                    <input type="radio" name='succeed' />
                    10% left
                  </div>
                  <div className='flex-box'>
                    <input type="radio" name='succeed' />
                    15% left
                  </div>
                </div>
              </div>

              <div className='flex-box-col'>
                <p>Growth Ratio:</p>
                if the account or total net worth is greater than --% then alert
                <p>every <input type='number'/>%</p>
              </div>
            </div>


          </div>
        </div> */}

        <div className='list-container'>
          <div className="container setting-container">
            <div className='flex-box-col'>
              <div className='flex-box title'>
                <Database />
                <p>Data</p>
              </div>

              <div className='flex-box'>
                <button onClick={clearAppData}>
                  Clear Data
                </button>

                <button onClick={loadDemoData}>
                  Demo Data
                </button>
              </div>

            </div>
          </div>
        </div>
      </main>
    </>
  );
}
