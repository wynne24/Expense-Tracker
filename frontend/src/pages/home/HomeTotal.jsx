import { WalletCards, BanknoteArrowUp, BanknoteArrowDown, CalendarCheck } from "lucide-react";
import { money } from "../../utils/format";
import { getPercent, get1stTxDate } from "../../utils/get";
import dayjs from 'dayjs'
import "./HomeTotal.css";

export function HomeTotal({
  acc,
  transactions,
  totalIncome,
  totalOutcome,
  totalInitialBalance,
  totalNetworth,
}) {
  const growthPercent =
    ((totalNetworth - totalInitialBalance) / totalInitialBalance) * 100 || 0;
  const totalDaySpent = useMemo(() => {
    if (!transactions) return 0;

    const firstDate = get1stTxDate(transactions);
    const days = dayjs().startOf("day").diff(firstDate.startOf("day"), "day");
    return Math.max(0, days);
  }, [transactions]);

  return (
    <div className="home-top-container">
      <div className="home-total-card">
        <div className="list-header total-header first">
          <div className="header">
            <WalletCards />
            Total Net Worth
          </div>
        </div>
        <div className="card-info home-card-info">
          <div className="total-box">
            <p className="home-total">
              {totalNetworth >= 0 || "-"}
              <span className="acc-currency">{acc.currency}</span>
              {money(Math.abs(totalNetworth))}
            </p>
            <p className={growthPercent < 0 ? "note red percent" : "note green percent"}>
              {growthPercent > 0 ? "+" : growthPercent === 0 ? "" : "-"}
              {money(Math.abs(growthPercent).toFixed(2))}%
            </p>
          </div>
          <p className="note">
            Total Initial: <span className="acc-currency">{acc.currency}</span>
            {money(totalInitialBalance)}
          </p>
        </div>
      </div>

      <div className="home-total-card">
        <div className="list-header total-header second">
          <div className="header">
            <BanknoteArrowUp />
            Total Income
          </div>
        </div>
        <div className="card-info home-card-info">
          <p className="home-total">
            {totalIncome >= 0 || "-"}
            <span className="acc-currency">{acc.currency}</span>
            {money(Math.abs(totalIncome))}
          </p>
          <p className="note green">
            {money(getPercent(totalIncome, totalIncome + totalOutcome).toFixed(2))}%
          </p>
        </div>
      </div>

      <div className="home-total-card">
        <div className="list-header total-header third">
          <div className="header">
            <BanknoteArrowDown />
            Total Outcome
          </div>
        </div>
        <div className="card-info home-card-info">
          <p className="home-total">
            {totalOutcome >= 0 || "-"}
            <span className="acc-currency">{acc.currency}</span>
            {money(Math.abs(totalOutcome))}
          </p>
          <p className="note red">
            {money(getPercent(totalOutcome, totalIncome + totalOutcome).toFixed(2))}%
          </p>
        </div>
      </div>

      <div className="home-total-card">
        <div className="list-header total-header fourth">
          <div className="header">
            <CalendarCheck />
            Days Spent
          </div>
        </div>
        <div className="card-info home-card-info">
          <p className="home-total">{totalDaySpent}</p>
          <p className="note">Start date: {get1stTxDate(transactions).format("MMM DD, YY")}</p>
        </div>
      </div>
    </div>
  );
}
