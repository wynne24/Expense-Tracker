import { SunMoon, Sun, Moon, Bolt, Bell, Database } from "lucide-react";
import { ConfirmForm } from "../../components/ConfirmForm";
import "./SettingPage.css";
import { useRef } from "react";

export function SettingPage({
  theme,
  toggleTheme,
  clearAppData,
  loadDemoData,
}) {
  const clearRef = useRef(null);
  const loadRef = useRef(null);

  const handleClearData = () => {
    clearRef.current.showModal();
  };

  const handleLoadDemo = () => {
    loadRef.current.showModal();
  };
  
  const cancelClear = () => {
    clearRef.current.close();
  };

  const confirmClear = () => {
    clearAppData();
    cancelClear();
  };
  
  const cancelLoad = () => {
    loadRef.current.close();
  };
  
  const confirmLoad = () => {
    loadDemoData();
    cancelLoad();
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
                {/* store save data in userData = {accounts: [], transactions: [], goals: []} */}
                {/* <button>Save Data</button>

                <button>Load Data</button> */}

                <button onClick={handleClearData}>Clear Data</button>

                <button onClick={handleLoadDemo}>Demo Data</button>
              </div>
            </div>
          </div>
        </div>

        <ConfirmForm
          text={
            "Clearing data will perminently remove all of your progress. Are you sure you want to clear all the Data?"
          }
          yes={confirmClear}
          no={cancelClear}
          cfRef={clearRef}
          color={"var(--stock-down)"}
        />
        <ConfirmForm
          text={
            "Loading Demo Data will perminently replace all of your progress which can't be restore. Are you sure you want to load Demo Data?"
          }
          yes={confirmLoad}
          no={cancelLoad}
          cfRef={loadRef}
          color={"var(--stock-down)"}
        />
      </main>
    </>
  );
}
