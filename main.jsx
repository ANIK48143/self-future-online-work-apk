import React from 'react';
import { createRoot } from 'react-dom/client';
import { LayoutDashboard, Users, ListTodo, Wallet, Package, GraduationCap, Settings, Bell } from 'lucide-react';
import './style.css';

const menu = [
  [LayoutDashboard, 'ড্যাশবোর্ড'], [Users, 'ব্যবহারকারী'],
  [ListTodo, 'কাজ ও সাবমিশন'], [Package, 'প্যাকেজ'],
  [GraduationCap, 'প্রশিক্ষণ'], [Wallet, 'উত্তোলন'], [Settings, 'সেটিংস']
];

function App() {
  return <div className="layout">
    <aside>
      <div className="brand"><b>SF</b><span>SELF FUTURE<br/><small>ONLINE WORK</small></span></div>
      <div className="adminTag">ADMIN PANEL</div>
      {menu.map(([Icon, label]) => <div className="nav" key={label}><Icon size={18}/>{label}</div>)}
      <div className="sideNote">Starter dashboard · Demo mode</div>
    </aside>
    <main>
      <header><div><h2>ড্যাশবোর্ড</h2><small>Self Future Online Work পরিচালনা করুন</small></div><div className="headerRight"><Bell size={20}/> Admin (Demo)</div></header>
      <div className="notice">এটি ডেমো অ্যাডমিন প্যানেল। Firebase ও নিরাপদ backend যুক্ত না হওয়া পর্যন্ত এখানে বাস্তব ব্যবহারকারী বা পেমেন্ট ডেটা দেখাবে না।</div>
      <section className="cards">
        <Stat title="মোট ব্যবহারকারী" value="—" hint="সার্ভার সংযুক্ত নয়"/>
        <Stat title="চলমান কাজ" value="—" hint="সার্ভার সংযুক্ত নয়"/>
        <Stat title="অপেক্ষমাণ উত্তোলন" value="—" hint="সার্ভার সংযুক্ত নয়"/>
        <Stat title="মোট লেনদেন" value="—" hint="সার্ভার সংযুক্ত নয়"/>
      </section>
      <section className="panel">
        <div className="panelHead"><h3>অপেক্ষমাণ উত্তোলন</h3><button>ডেমো</button></div>
        <div className="empty"><b>এখনো কোনো ডেটা নেই</b><span>Firebase backend যুক্ত হলে আবেদন এখানে দেখা যাবে।</span></div>
      </section>
      <section className="panel">
        <h3>অ্যাডমিনের করণীয়</h3>
        <ul>
          <li>ব্যবহারকারীর পরিচয় ও কাজ যাচাই করুন।</li>
          <li>প্রতিটি withdrawal-এর জন্য ledger entry ও payout reference সংরক্ষণ করুন।</li>
          <li>Admin role server-side custom claim দিয়ে নিয়ন্ত্রণ করুন।</li>
          <li>ক্লায়েন্ট থেকে wallet balance পরিবর্তন করতে দেবেন না।</li>
        </ul>
      </section>
    </main>
  </div>;
}
function Stat({title, value, hint}) {
  return <div className="stat"><span>{title}</span><strong>{value}</strong><small>{hint}</small></div>;
}
createRoot(document.getElementById('root')).render(<App/>);
