import { SunMoon, Sun, Moon, Bolt, Bell, Database } from "lucide-react";
import { ConfirmForm } from "../../components/ConfirmForm";
import "./SettingPage.css";
import { useRef, useState } from "react";

export function SettingPage({
  theme,
  toggleTheme,
  clearAppData,
  loadDemoData,
  restoreData,
  saveCurrentData
}) {
  const cfRef = useRef(null);
  const [confirm, setConfirm] = useState(null);

  const askToConfirm = (text, action) => {
    setConfirm({ text, action });
    cfRef.current?.showModal();
  };

  const cancelConfirm= () => {
    cfRef.current?.close();
  };

  return (
    <>
      <title>Settings</title>

      <main className="setting-page">
        <div className="page-title">
          <h1>Settings</h1>
          <p>Controls your display preferences and manage your data. ⚙️</p>
        </div>

        <div className="list-container">
          <div className="container setting-container">
            <div className="flex-box-col">
              <div className="flex-box title">
                <SunMoon />
                <p>Theme</p>
              </div>
              <div className="flex-box">
                <button
                  style={{
                    backgroundColor: theme === "light" && "var(--btn-hover)",
                  }}
                  onClick={toggleTheme}
                >
                  <Sun />
                  Light
                </button>
                <button
                  style={{
                    backgroundColor: theme === "dark" && "var(--btn-hover)",
                  }}
                  onClick={toggleTheme}
                >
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

        <div className="list-container">
          <div className="container setting-container">
            <div className="flex-box-col">
              <div className="flex-box title">
                <Database />
                <p>Data</p>
              </div>

              <div className="flex-box" style={{flexWrap: "wrap"}}>
                <button onClick={() =>
                    askToConfirm(
                      "Clear current data? A copy will be saved as previous data.",
                      clearAppData
                    )
                  }
                >Clear Data</button>

                <button onClick={() =>
                  askToConfirm(
                    "Load demo data? A copy of current data will be saved as previous data.",
                    loadDemoData
                  )
                }>Clear Data</button>

                <button onClick={() =>
                  askToConfirm("Save current data as previous data?", saveCurrentData)
                }>Save Current Data</button>

                <button onClick={() =>
                  askToConfirm("Restore the previous data?", restoreData)
                }>Previous Data</button>
              </div>
            </div>
          </div>
        </div>

        <ConfirmForm
          text={confirm?.text ?? ''}
          yes={() => confirm?.action?.()}
          no={cancelConfirm}
          cfRef={cfRef}
          color={"var(--stock-down)"}
        />
      </main>
    </>
  );
}
