import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import FinanceChart from "./components/FinanceChart";
import Profile from "./components/Profile";
import Auth from "./components/Auth";

import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");

  // 🟡 Undo states
  const [undoItem, setUndoItem] = useState(null);
  const [showUndo, setShowUndo] = useState(false);
  let undoTimer = null;

  // 🔐 Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  // ➕ Add transaction
  const addTransaction = async (transaction) => {
    if (!user) return;

    await addDoc(collection(db, "users", user.uid, "expenses"), {
      ...transaction,
      createdAt: serverTimestamp(),
    });
  };

  // 🗑️ Delete transaction
  const deleteTransaction = async (transaction) => {
    if (!user) return;

    await deleteDoc(
      doc(db, "users", user.uid, "expenses", transaction.id)
    );

    setUndoItem(transaction);
    setShowUndo(true);

    undoTimer = setTimeout(() => {
      setShowUndo(false);
      setUndoItem(null);
    }, 10000);
  };

  // ⏪ Undo delete
  const undoDelete = async () => {
    if (!undoItem || !user) return;

    await addDoc(collection(db, "users", user.uid, "expenses"), {
      title: undoItem.title,
      amount: undoItem.amount,
      type: undoItem.type,
      createdAt: serverTimestamp(),
    });

    clearTimeout(undoTimer);
    setShowUndo(false);
    setUndoItem(null);
  };

  // 📥 Load transactions
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "users", user.uid, "expenses"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTransactions(data);
    });

    return () => unsub();
  }, [user]);

  if (!user) return <Auth />;

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={() => signOut(auth)}
      />

      <div className="container">
        {activeTab === "dashboard" && (
          <>
            <div className="dashboard-grid">
              <div className="left-grid">
                <SummaryCards income={income} expense={expense} />
              </div>
              <div className="right-grid">
                <ExpenseForm onAddTransaction={addTransaction} />
              </div>
            </div>

            <div className="chart-section">
              <FinanceChart income={income} expense={expense} />
            </div>
          </>
        )}

        {activeTab === "history" && (
          <div className="history-wrapper">
            <div className="card history-card">
              <h3>Recent Transactions</h3>

              {transactions.map((t) => (
                <div key={t.id} className="transaction">
                  <strong>{t.title}</strong>

                  <div className="transaction-actions">
                    <span className={t.type === "income" ? "green" : "red"}>
                      {t.type === "income" ? "+" : "-"}₹{t.amount}
                    </span>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTransaction(t)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "profile" && <Profile user={user} />}
      </div>

      {/* 🔔 UNDO BAR */}
      {showUndo && (
        <div className="undo-bar">
          Transaction deleted
          <button onClick={undoDelete}>UNDO</button>
        </div>
      )}
    </>
  );
}

export default App;

