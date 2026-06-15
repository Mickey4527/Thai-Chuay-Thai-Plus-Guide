"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Home,
  Landmark,
  ShoppingCart,
  Trash2,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  CreditCard,
  PiggyBank,
  TrendingDown,
  Plus,
} from "lucide-react";

const DAILY_CAP = 200;
const MONTHLY_CAP = 1000;
const GOV_RATIO = 0.6;

const QUICK_AMOUNTS = [50, 100, 200, 300, 500];

const CACHE_KEY = "thaichuaithai-calc";

interface CachedData {
  date: string;
  transactions: Transaction[];
  remainingBalance: string;
  nextId: number;
}

function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function loadCache(): CachedData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const data: CachedData = JSON.parse(raw);
    // Auto-clear if it's a different day
    if (data.date !== getTodayStr()) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function saveCache(data: CachedData): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // storage full or unavailable — silently ignore
  }
}

interface Transaction {
  id: number;
  itemPrice: number;
  govPays: number;
  userPays: number;
  timestamp: string;
}

interface CalculationResult {
  itemPrice: number;
  govPays: number;
  userPays: number;
  savings: number;
  savingsPercent: number;
  remainingAfterDaily: number;
  remainingAfterMonthly: number;
  warnings: string[];
}

export default function Calculator() {
  const [itemPrice, setItemPrice] = useState<string>("");
  const [remainingBalance, setRemainingBalance] = useState<string>("1000");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [nextId, setNextId] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);
  const isInitialMount = useRef(true);

  // Load from cache on mount
  useEffect(() => {
    const cached = loadCache();
    if (cached) {
      setTransactions(cached.transactions);
      setRemainingBalance(cached.remainingBalance);
      setNextId(cached.nextId);
    }
    setIsLoaded(true);
  }, []);

  // Save to cache whenever transactions or balance change (skip initial mount)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (!isLoaded) return;
    saveCache({
      date: getTodayStr(),
      transactions,
      remainingBalance,
      nextId,
    });
  }, [transactions, remainingBalance, nextId, isLoaded]);

  // Calculate how much gov subsidy has been used today from transactions
  const dailyGovUsed = transactions.reduce((sum, t) => sum + t.govPays, 0);
  const dailyGovRemaining = Math.max(0, DAILY_CAP - dailyGovUsed);

  const calculate = useCallback(
    (price?: number) => {
      const priceNum = price ?? parseFloat(itemPrice);
      const balanceNum = parseFloat(remainingBalance);

      if (isNaN(priceNum) || priceNum <= 0) {
        setResult(null);
        return;
      }

      if (isNaN(balanceNum) || balanceNum < 0) {
        setResult(null);
        return;
      }

      const warnings: string[] = [];

      // Calculate ideal government contribution (60%)
      let govPays = Math.round(priceNum * GOV_RATIO * 100) / 100;

      // Check daily cap (considering already used today)
      const effectiveDailyCap = dailyGovRemaining;
      if (govPays > effectiveDailyCap) {
        if (effectiveDailyCap <= 0) {
          warnings.push(
            `สิทธิ์วันนี้ใช้หมดแล้ว (${DAILY_CAP} บาท/วัน) — คุณต้องจ่ายเต็มจำนวน`
          );
        } else {
          warnings.push(
            `สิทธิ์วันนี้เหลือแค่ ${effectiveDailyCap.toLocaleString()} บาท (จาก ${DAILY_CAP} บาท/วัน) — ส่วนที่เกินคุณต้องจ่ายเอง`
          );
        }
        govPays = Math.max(0, effectiveDailyCap);
      }

      // Check remaining monthly balance
      if (govPays > balanceNum) {
        if (balanceNum <= 0) {
          warnings.push(
            `สิทธิ์เดือนนี้ใช้หมดแล้ว — คุณต้องจ่ายเต็มจำนวน`
          );
        } else {
          warnings.push(
            `ยอดคงเหลือเดือนนี้ (${balanceNum.toLocaleString()} บาท) ไม่พอ — รัฐช่วยจ่ายได้เท่าที่เหลือ`
          );
        }
        govPays = Math.max(0, balanceNum);
      }

      govPays = Math.round(govPays * 100) / 100;
      const userPays = Math.round((priceNum - govPays) * 100) / 100;
      const savings = govPays;
      const savingsPercent =
        priceNum > 0 ? Math.round((govPays / priceNum) * 100) : 0;
      const remainingAfterDaily =
        Math.round(Math.max(0, dailyGovRemaining - govPays) * 100) / 100;
      const remainingAfterMonthly =
        Math.round(Math.max(0, balanceNum - govPays) * 100) / 100;

      setResult({
        itemPrice: priceNum,
        govPays,
        userPays,
        savings,
        savingsPercent,
        remainingAfterDaily,
        remainingAfterMonthly,
        warnings,
      });
    },
    [itemPrice, remainingBalance, dailyGovRemaining]
  );

  const addTransaction = () => {
    if (!result) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newTransaction: Transaction = {
      id: nextId,
      itemPrice: result.itemPrice,
      govPays: result.govPays,
      userPays: result.userPays,
      timestamp: timeStr,
    };

    setTransactions([...transactions, newTransaction]);
    setNextId(nextId + 1);

    // Deduct from monthly balance
    const balanceNum = parseFloat(remainingBalance);
    const newBalance = Math.max(0, balanceNum - result.govPays);
    setRemainingBalance(newBalance.toString());

    // Clear the input and result
    setItemPrice("");
    setResult(null);
  };

  const removeTransaction = (id: number) => {
    const tx = transactions.find((t) => t.id === id);
    if (tx) {
      // Refund the gov amount back to monthly balance
      const balanceNum = parseFloat(remainingBalance);
      const newBalance = Math.min(MONTHLY_CAP, balanceNum + tx.govPays);
      setRemainingBalance(newBalance.toString());
      setTransactions(transactions.filter((t) => t.id !== id));
    }
  };

  const resetAll = () => {
    setTransactions([]);
    setRemainingBalance("1000");
    setItemPrice("");
    setResult(null);
    setNextId(1);
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch {
      // ignore
    }
  };

  const handleQuickAmount = (amount: number) => {
    setItemPrice(amount.toString());
    // Use setTimeout to ensure state is updated before calculating
    setTimeout(() => {
      const balanceNum = parseFloat(remainingBalance);
      if (isNaN(balanceNum) || balanceNum < 0) return;

      const warnings: string[] = [];
      let govPays = Math.round(amount * GOV_RATIO * 100) / 100;
      const effectiveDailyCap = dailyGovRemaining;

      if (govPays > effectiveDailyCap) {
        if (effectiveDailyCap <= 0) {
          warnings.push(
            `สิทธิ์วันนี้ใช้หมดแล้ว (${DAILY_CAP} บาท/วัน) — คุณต้องจ่ายเต็มจำนวน`
          );
        } else {
          warnings.push(
            `สิทธิ์วันนี้เหลือแค่ ${effectiveDailyCap.toLocaleString()} บาท (จาก ${DAILY_CAP} บาท/วัน) — ส่วนที่เกินคุณต้องจ่ายเอง`
          );
        }
        govPays = Math.max(0, effectiveDailyCap);
      }

      if (govPays > balanceNum) {
        if (balanceNum <= 0) {
          warnings.push(`สิทธิ์เดือนนี้ใช้หมดแล้ว — คุณต้องจ่ายเต็มจำนวน`);
        } else {
          warnings.push(
            `ยอดคงเหลือเดือนนี้ (${balanceNum.toLocaleString()} บาท) ไม่พอ — รัฐช่วยจ่ายได้เท่าที่เหลือ`
          );
        }
        govPays = Math.max(0, balanceNum);
      }

      govPays = Math.round(govPays * 100) / 100;
      const userPays = Math.round((amount - govPays) * 100) / 100;

      setResult({
        itemPrice: amount,
        govPays,
        userPays,
        savings: govPays,
        savingsPercent: amount > 0 ? Math.round((govPays / amount) * 100) : 0,
        remainingAfterDaily:
          Math.round(Math.max(0, dailyGovRemaining - govPays) * 100) / 100,
        remainingAfterMonthly:
          Math.round(Math.max(0, balanceNum - govPays) * 100) / 100,
        warnings,
      });
    }, 0);
  };

  const handlePriceChange = (value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, "");
    setItemPrice(cleaned);
  };

  const handleBalanceChange = (value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, "");
    setRemainingBalance(cleaned);
  };

  const balanceNum = parseFloat(remainingBalance || "0");
  const usedAmount = MONTHLY_CAP - Math.max(0, balanceNum);
  const usedPercent = Math.min(
    100,
    Math.max(0, (usedAmount / MONTHLY_CAP) * 100)
  );

  const totalItemPrice = transactions.reduce((s, t) => s + t.itemPrice, 0);
  const totalGovPays = transactions.reduce((s, t) => s + t.govPays, 0);
  const totalUserPays = transactions.reduce((s, t) => s + t.userPays, 0);

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-5 py-3 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-primary font-semibold hover:opacity-70 transition-opacity"
          >
            <Home className="w-5 h-5" />
            <span>หน้าแรก</span>
          </Link>
          <h1 className="text-base font-bold text-foreground flex items-center gap-1.5">
            <ShoppingCart className="w-4 h-4 text-accent" />
            คำนวณราคา
          </h1>
        </div>
      </div>

      <div className="flex-1 max-w-lg mx-auto w-full px-5 py-6 space-y-5">
        {/* Monthly balance card */}
        <div
          className="bg-white rounded-3xl border border-gray-100 p-5"
          style={{ boxShadow: "0 2px 12px rgba(0, 35, 164, 0.05)" }}
        >
          <label
            htmlFor="remaining-balance"
            className="flex items-center gap-2 text-base font-bold mb-3"
          >
            <CreditCard className="w-5 h-5 text-primary" />
            ยอดสิทธิ์คงเหลือเดือนนี้
          </label>
          <div className="relative">
            <input
              id="remaining-balance"
              type="text"
              inputMode="decimal"
              value={remainingBalance}
              onChange={(e) => handleBalanceChange(e.target.value)}
              placeholder="1000"
              className="w-full text-xl font-bold p-4 pr-16 rounded-2xl border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted font-semibold">
              บาท
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-3">
            <div className="flex justify-between text-sm text-muted mb-1">
              <span>
                ใช้ไปแล้ว{" "}
                <strong className="text-foreground">
                  {Math.max(0, usedAmount).toLocaleString()}
                </strong>{" "}
                บาท
              </span>
              <span>
                คงเหลือ{" "}
                <strong className="text-primary">
                  {Math.max(0, balanceNum).toLocaleString()}
                </strong>{" "}
                บาท
              </span>
            </div>
            <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-fill"
                style={{
                  width: `${usedPercent}%`,
                  backgroundColor:
                    usedPercent > 80
                      ? "#EF4444"
                      : usedPercent > 50
                        ? "#F59E0B"
                        : "#22C55E",
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted mt-1">
              <span>จาก {MONTHLY_CAP.toLocaleString()} บาท/เดือน</span>
              <span>
                สิทธิ์วันนี้เหลือ{" "}
                <strong
                  className={
                    dailyGovRemaining <= 0 ? "text-danger" : "text-warning"
                  }
                >
                  {dailyGovRemaining.toLocaleString()}
                </strong>{" "}
                / {DAILY_CAP} บาท
              </span>
            </div>
          </div>
        </div>

        {/* Price input card */}
        <div
          className="bg-white rounded-3xl border border-gray-100 p-5"
          style={{ boxShadow: "0 2px 12px rgba(0, 35, 164, 0.05)" }}
        >
          <label
            htmlFor="item-price"
            className="flex items-center gap-2 text-base font-bold mb-3"
          >
            <ShoppingCart className="w-5 h-5 text-accent" />
            ราคาสินค้าที่จะซื้อ
          </label>
          <div className="relative">
            <input
              id="item-price"
              type="text"
              inputMode="decimal"
              value={itemPrice}
              onChange={(e) => handlePriceChange(e.target.value)}
              placeholder="เช่น 100"
              className="w-full text-2xl font-bold p-4 pr-16 rounded-2xl border-2 border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted font-semibold">
              บาท
            </span>
          </div>

          {/* Quick amounts */}
          <div className="mt-3">
            <p className="text-sm font-semibold text-muted mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              เลือกยอดตัวอย่าง:
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map((amount) => (
                <button
                  key={amount}
                  onClick={() => handleQuickAmount(amount)}
                  className={`quick-btn px-4 py-2.5 rounded-xl font-bold text-base border-2 cursor-pointer transition-colors ${
                    itemPrice === amount.toString()
                      ? "bg-primary text-white border-primary"
                      : "bg-secondary text-foreground border-gray-200 hover:border-primary hover:text-primary"
                  }`}
                >
                  {amount} ฿
                </button>
              ))}
            </div>
          </div>

          {/* Calculate button */}
          <button
            id="calculate-btn"
            onClick={() => calculate()}
            className="w-full mt-4 bg-primary text-white text-lg font-bold py-4 rounded-2xl hover:bg-primary-dark active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
            style={{ minHeight: "56px" }}
          >
            <PiggyBank className="w-5 h-5" />
            คำนวณ
          </button>
        </div>

        {/* Results */}
        {result && (
          <div
            className="bg-white rounded-3xl border border-gray-100 p-5 result-appear space-y-4"
            style={{ boxShadow: "0 2px 12px rgba(0, 35, 164, 0.05)" }}
          >
            <h3 className="font-bold text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              ผลการคำนวณ
            </h3>

            {/* Warnings */}
            {result.warnings.length > 0 && (
              <div className="space-y-2">
                {result.warnings.map((warning, i) => (
                  <div
                    key={i}
                    className="bg-warning/10 border-l-4 border-warning rounded-r-lg p-3 flex items-start gap-2"
                  >
                    <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                    <p className="font-semibold text-warning text-sm">
                      {warning}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Result cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-primary text-white rounded-2xl p-4 text-center">
                <Landmark className="w-5 h-5 mx-auto mb-1 opacity-80" />
                <p className="text-xs opacity-80 mb-0.5">รัฐช่วยจ่าย</p>
                <p className="text-2xl font-extrabold">
                  {result.govPays.toLocaleString()} ฿
                </p>
              </div>
              <div className="bg-accent text-white rounded-2xl p-4 text-center">
                <ShoppingCart className="w-5 h-5 mx-auto mb-1 opacity-80" />
                <p className="text-xs opacity-80 mb-0.5">คุณจ่ายจริง</p>
                <p className="text-2xl font-extrabold">
                  {result.userPays.toLocaleString()} ฿
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-success/10 border-2 border-success rounded-2xl p-4 text-center">
                <p className="text-xs text-muted mb-0.5">ประหยัดได้</p>
                <p className="text-xl font-extrabold text-success">
                  {result.savings.toLocaleString()} ฿
                </p>
                <p className="text-xs text-success font-semibold">
                  ({result.savingsPercent}% จากราคาเต็ม)
                </p>
              </div>
              <div className="bg-primary/5 border-2 border-primary rounded-2xl p-4 text-center">
                <p className="text-xs text-muted mb-0.5">
                  ยอดเดือนเหลือหลังซื้อ
                </p>
                <p className="text-xl font-extrabold text-primary">
                  {result.remainingAfterMonthly.toLocaleString()} ฿
                </p>
                <p className="text-xs text-muted">
                  วันนี้เหลือ {result.remainingAfterDaily.toLocaleString()} ฿
                </p>
              </div>
            </div>

            {/* Add to daily log button */}
            <button
              onClick={addTransaction}
              className="w-full bg-success text-white text-lg font-bold py-4 rounded-2xl hover:bg-success/90 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
              style={{ minHeight: "56px" }}
            >
              <Plus className="w-5 h-5" />
              บันทึกรายการนี้
            </button>
          </div>
        )}

        {/* Daily transaction log */}
        <div
          className="bg-white rounded-3xl border border-gray-100 p-5"
          style={{ boxShadow: "0 2px 12px rgba(0, 35, 164, 0.05)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              บันทึกรายจ่ายวันนี้
            </h3>
            {transactions.length > 0 && (
              <button
                onClick={resetAll}
                className="flex items-center gap-1.5 text-sm font-semibold text-danger hover:text-danger/80 transition-colors cursor-pointer px-3 py-1.5 rounded-lg hover:bg-danger/10"
              >
                <RotateCcw className="w-4 h-4" />
                รีเซ็ตทั้งหมด
              </button>
            )}
          </div>

          {transactions.length === 0 ? (
            <div className="text-center py-8 text-muted">
              <ShoppingCart className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm">ยังไม่มีรายการ</p>
              <p className="text-xs">คำนวณราคาแล้วกด &quot;บันทึกรายการ&quot;</p>
            </div>
          ) : (
            <>
              {/* Transaction table */}
              <div className="overflow-x-auto -mx-2">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-100">
                      <th className="text-left py-2 px-2 font-semibold text-muted">
                        #
                      </th>
                      <th className="text-left py-2 px-2 font-semibold text-muted">
                        เวลา
                      </th>
                      <th className="text-right py-2 px-2 font-semibold text-muted">
                        ราคา
                      </th>
                      <th className="text-right py-2 px-2 font-semibold text-primary">
                        รัฐจ่าย
                      </th>
                      <th className="text-right py-2 px-2 font-semibold text-accent">
                        จ่ายเอง
                      </th>
                      <th className="py-2 px-1"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, i) => (
                      <tr
                        key={tx.id}
                        className="border-b border-gray-50 hover:bg-secondary/50"
                      >
                        <td className="py-2.5 px-2 text-muted">{i + 1}</td>
                        <td className="py-2.5 px-2 text-muted text-xs">
                          {tx.timestamp}
                        </td>
                        <td className="py-2.5 px-2 text-right font-semibold">
                          {tx.itemPrice.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-primary">
                          {tx.govPays.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-accent">
                          {tx.userPays.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-1 text-center">
                          <button
                            onClick={() => removeTransaction(tx.id)}
                            className="text-muted hover:text-danger transition-colors cursor-pointer p-1 rounded"
                            aria-label="ลบรายการ"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-primary/20 bg-primary/5">
                      <td
                        colSpan={2}
                        className="py-2.5 px-2 font-bold text-primary"
                      >
                        รวมทั้งหมด
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold">
                        {totalItemPrice.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-primary">
                        {totalGovPays.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-accent">
                        {totalUserPays.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-1"></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Daily summary */}
              <div className="mt-4 bg-secondary rounded-2xl p-4">
                <p className="font-bold mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  สรุปวันนี้:
                </p>
                <p className="text-sm">
                  ซื้อของ {transactions.length} รายการ รวม{" "}
                  <strong>{totalItemPrice.toLocaleString()} บาท</strong> → จ่ายจริง{" "}
                  <strong className="text-accent">
                    {totalUserPays.toLocaleString()} บาท
                  </strong>{" "}
                  ประหยัดไป{" "}
                  <strong className="text-success">
                    {totalGovPays.toLocaleString()} บาท
                  </strong>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
