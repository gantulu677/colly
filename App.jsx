import React, { useState, useEffect } from 'react';
import {
  Gift,
  Bell,
  User,
  Home,
  Wallet,
  MessageSquareHeart,
  PlayCircle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Crown,
  Trophy,
  CheckCircle2,
  RefreshCw,
  Info,
  Play,
  Film,
  Copy,
  LogOut,
  Headphones,
  Ticket,
  History,
  X,
  Sparkles,
  TrendingUp,
  Clock,
  Search,
  FileText
} from 'lucide-react';

// Helper to format Indonesian Rupiah
const formatRupiah = (num) => {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
};

export default function App() {
  // Navigation & Screen State
  const [currentScreen, setCurrentScreen] = useState('SplashScreen');
  const [currentPage, setCurrentPage] = useState('DashboardPage');

  // User & App Data State
  const [userPhone, setUserPhone] = useState('+62 812-3456-7890');
  const [phoneInput, setPhoneInput] = useState('');
  const [balance, setBalance] = useState(1250000);
  const [selectedMethod, setSelectedMethod] = useState('DANA');
  const [withdrawAccount, setWithdrawAccount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [testiFilter, setTestiFilter] = useState('all');
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [disbursementSearch, setDisbursementSearch] = useState('');

  // Interactive Lists State
  const [participations, setParticipations] = useState([
    { id: 1, title: 'Giveaway Saldo DANA #42', status: 'Terdaftar' }
  ]);

  const [withdrawHistory, setWithdrawHistory] = useState([
    {
      id: 1,
      method: 'DANA',
      account: '0812****890',
      date: 'Kemarin, 14:20 WIB',
      amount: 250000,
      status: 'Berhasil'
    }
  ]);

  // Overlay BottomSheet & Toast State
  const [bottomSheet, setBottomSheet] = useState({
    isOpen: false,
    type: null,
    title: '',
    extra: ''
  });
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = (message) => {
    setToast({ visible: true, message });
  };

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        setToast({ visible: false, message: '' });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [toast.visible]);

  // Handlers
  const handleLogin = (e) => {
    e.preventDefault();
    const cleaned = phoneInput.trim();
    if (!cleaned || cleaned.length < 8) {
      showToast('Masukkan nomor HP yang valid!');
      return;
    }
    setUserPhone('+62 ' + cleaned);
    setCurrentScreen('AppScreen');
    setCurrentPage('DashboardPage');
    showToast('Berhasil masuk!');
  };

  const handleLogout = () => {
    setCurrentScreen('LoginScreen');
    showToast('Anda telah keluar akun.');
  };

  const handleJoinGiveaway = (title) => {
    setParticipations((prev) => [
      { id: Date.now(), title, status: 'Terdaftar' },
      ...prev
    ]);
    showToast(`Berhasil mendaftar ${title}!`);
  };

  const handleWithdraw = () => {
    const amt = parseInt(withdrawAmount, 10);
    if (!withdrawAccount.trim()) {
      showToast('Masukkan nomor tujuan / rekening!');
      return;
    }
    if (isNaN(amt) || amt < 50000) {
      showToast('Minimal pencairan adalah Rp 50.000!');
      return;
    }
    if (amt > balance) {
      showToast('Saldo tidak mencukupi!');
      return;
    }

    setBalance((prev) => prev - amt);
    setWithdrawHistory((prev) => [
      {
        id: Date.now(),
        method: selectedMethod,
        account: withdrawAccount.trim(),
        date: 'Baru saja',
        amount: amt,
        status: 'Diproses'
      },
      ...prev
    ]);
    setWithdrawAmount('');
    showToast(`Pencairan ${formatRupiah(amt)} ke ${selectedMethod} diproses!`);
  };

  const openBottomSheet = (type, title, extra = '') => {
    setBottomSheet({ isOpen: true, type, title, extra });
  };

  const closeBottomSheet = () => {
    setBottomSheet({ isOpen: false, type: null, title: '', extra: '' });
  };

  const copyReferral = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('WILLIE26').catch(() => {});
    }
    showToast('Kode referral WILLIE26 disalin!');
  };

  const testimoniData = [
    {
      id: 1,
      name: 'Dewi Lestari',
      amount: 500000,
      cat: 'dana',
      text: 'Alhamdulillah buat tambah-tambah belanja bulanan. Pencairan super cepat!'
    },
    {
      id: 2,
      name: 'Ahmad Fauzi',
      amount: 1000000,
      cat: 'bank',
      text: 'Mantap banget, masuk ke rekening BCA tanpa potongan sepeserpun.'
    },
    {
      id: 3,
      name: 'Rina Marlina',
      amount: 750000,
      cat: 'dana',
      text: 'Terima kasih Bang Willie! Beneran cair 100% tanpa potongan.'
    }
  ];

  const filteredTestimoni =
    testiFilter === 'all'
      ? testimoniData
      : testimoniData.filter((item) => item.cat === testiFilter);

  const disbursementTransactions = [
    {
      name: 'Nurul Aisyah',
      method: 'DANA',
      account: '6677',
      date: '04 Des 2026',
      receipt: 'TRX-849208',
      amount: 20000000,
      status: 'Cair',
      action: 'openReceiptModal'
    },
    {
      name: 'Rina Marlina',
      method: 'DANA',
      account: '7890',
      date: '03 Des 2026',
      receipt: 'TRX-849207',
      amount: 20000000,
      status: 'Cair',
      action: 'openReceiptModal'
    },
    {
      name: 'Dimas Pratama',
      method: 'BCA',
      account: '2311',
      date: '02 Des 2026',
      receipt: 'TRX-849206',
      amount: 20000000,
      status: 'Cair',
      action: 'openReceiptModal'
    },
    {
      name: 'Siti Nurhaliza',
      method: 'BRI',
      account: '9821',
      date: '02 Des 2026',
      receipt: 'TRX-849205',
      amount: 20000000,
      status: 'Cair',
      action: 'openReceiptModal'
    },
    {
      name: 'Fajar Hidayat',
      method: 'GoPay',
      account: '3344',
      date: '01 Des 2026',
      receipt: 'TRX-849204',
      amount: 20000000,
      status: 'Cair',
      action: 'openReceiptModal'
    },
    {
      name: 'Hendra Wijaya',
      method: 'ShopeePay',
      account: '3322',
      date: '04 Des 2026',
      receipt: 'TRX-849201',
      amount: 20000000,
      status: 'Diproses Admin'
    }
  ];

  const filteredDisbursements = disbursementTransactions.filter((trx) => {
    const q = disbursementSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      trx.name.toLowerCase().includes(q) ||
      trx.method.toLowerCase().includes(q) ||
      trx.receipt.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen w-full bg-slate-100 flex justify-center font-sans antialiased">
      {/* App Layout Shell matching JSON spec */}
      <div
        className="flex flex-col w-full max-w-[500px] min-h-screen h-screen bg-white relative shadow-2xl overflow-hidden"
        style={{ margin: '0 auto' }}
      >
        {/* ==================== 1. SPLASH SCREEN ==================== */}
        {currentScreen === 'SplashScreen' && (
          <div className="flex flex-col h-full w-full relative text-white overflow-hidden">
            {/* Background Image */}
            <img
              src="https://awsimages.detik.net.id/community/media/visual/2024/07/19/willie-salim-2_34.jpeg?w=1200"
              alt="Willie Salim"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/75 via-emerald-900/80 to-emerald-950/95" />

            {/* Header with rightBadge */}
            <header className="p-4 flex items-center justify-between relative z-10">
              <span className="text-xs font-bold tracking-wider uppercase text-emerald-100">
                v2.6
              </span>
              <span className="text-xs font-bold bg-white/20 border border-white/25 px-3 py-1.5 rounded-full backdrop-blur-sm flex items-center gap-1.5 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                100% Tanpa Potongan
              </span>
            </header>

            {/* Content (flex: 1) */}
            <main className="flex-1 flex flex-col justify-center px-5 py-4 space-y-5 overflow-y-auto relative z-10">
              {/* Brand Hero */}
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-10 h-10 text-emerald-600" />
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Giveaway Willie Salim
                </h1>
                <p className="text-emerald-100 text-xs mt-1 max-w-xs mx-auto">
                  Berbagi rezeki setiap hari, langsung cair ke rekening & e-wallet Anda.
                </p>
              </div>

              {/* Section: total, countBar, pencairanCard */}
              <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 space-y-4 shadow-lg">
                {/* total */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-emerald-100 font-semibold">
                      Total Dana Dibagikan
                    </p>
                    <h2 className="text-2xl font-extrabold text-white mt-0.5">
                      Rp 1.850.000.000
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center text-amber-300">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>

                {/* countBar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-emerald-100">
                    <span>Kuota Pencairan Hari Ini</span>
                    <span className="font-bold text-white">82% Terpenuhi</span>
                  </div>
                  <div className="w-full h-2.5 bg-black/25 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-300 to-amber-400 rounded-full transition-all duration-700"
                      style={{ width: '82%' }}
                    />
                  </div>
                </div>

                {/* pencairanCard -> hariIni (jumlahCair, jumlahBelumCair) */}
                <div className="bg-white text-slate-800 rounded-2xl p-3.5 shadow-sm">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      Status Pencairan Hari Ini
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
                      LIVE
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2.5">
                      <p className="text-[11px] text-emerald-700 font-medium">
                        Jumlah Cair
                      </p>
                      <p className="text-base font-extrabold text-emerald-800 mt-0.5">
                        1.420 Orang
                      </p>
                    </div>
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-2.5">
                      <p className="text-[11px] text-amber-700 font-medium">
                        Belum Cair
                      </p>
                      <p className="text-base font-extrabold text-amber-800 mt-0.5">
                        312 Orang
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </main>

            {/* BottomAction */}
            <footer className="p-5 relative z-10">
              <button
                onClick={() => setCurrentScreen('LoginScreen')}
                className="w-full py-4 bg-white text-emerald-700 font-bold rounded-2xl shadow-lg hover:bg-emerald-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>Masuk</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </footer>
          </div>
        )}

        {/* ==================== 2. LOGIN SCREEN ==================== */}
        {currentScreen === 'LoginScreen' && (
          <div className="flex flex-col h-full w-full bg-slate-50">
            {/* Header */}
            <header className="p-4 bg-white border-b border-slate-100 flex items-center gap-3">
              <button
                onClick={() => setCurrentScreen('SplashScreen')}
                className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="font-bold text-slate-800 text-lg">Masuk Akun</h2>
            </header>

            {/* Content (flex: 1, scrollable) */}
            <main className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
              <div className="mb-8">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
                  <Gift className="w-7 h-7" />
                </div>
                <h1 className="text-2xl font-extrabold text-slate-800 mb-2">
                  Giveaway Willie Salim
                </h1>
                <p className="text-slate-500 text-sm">
                  Masukkan nomor WhatsApp / HP aktif Anda untuk melanjutkan dan klaim hadiah.
                </p>
              </div>

              <form id="login-form" onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="phone-input"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Nomor Handphone / WhatsApp
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-4 text-slate-500 font-semibold text-sm">
                      +62
                    </span>
                    <input
                      id="phone-input"
                      type="tel"
                      required
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="812-3456-7890"
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    Data Anda aman dan terenkripsi.
                  </p>
                </div>
              </form>
            </main>

            {/* BottomAction */}
            <footer className="p-6 bg-white border-t border-slate-100">
              <button
                type="submit"
                form="login-form"
                className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/30 hover:bg-emerald-700 active:scale-[0.98] transition-all"
              >
                Masuk
              </button>
            </footer>
          </div>
        )}

        {/* ==================== 3. APP SCREEN ==================== */}
        {currentScreen === 'AppScreen' && (
          <div className="flex flex-col h-full w-full bg-slate-50">
            {/* Header */}
            <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-20">
              {/* Logo */}
              <div
                className="flex items-center gap-2.5 cursor-pointer"
                onClick={() => setCurrentPage('DashboardPage')}
              >
                <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-sm">
                  <Gift className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-slate-800 text-base tracking-tight">
                  Willie Salim
                </span>
              </div>

              {/* notificationBtn & profileBtn */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openBottomSheet('notification', 'Notifikasi Terbaru')}
                  className="relative w-10 h-10 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
                </button>
                <button
                  onClick={() => setCurrentPage('ProfilePage')}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-colors ${
                    currentPage === 'ProfilePage'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                  }`}
                >
                  <User className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Content (flex: 1, scrollable) */}
            <main className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* ========== DASHBOARD PAGE ========== */}
              {currentPage === 'DashboardPage' && (
                <div className="space-y-5">
                  {/* TotalBalanceSection */}
                  <section className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-800 rounded-3xl p-5 text-white shadow-lg shadow-emerald-600/20 relative overflow-hidden space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold bg-white/20 border border-white/25 px-3 py-1 rounded-full flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                        100% Tanpa Potongan
                      </span>
                      <span className="text-xs font-semibold text-emerald-100">
                        Progress 50%
                      </span>
                    </div>

                    <div>
                      <p className="text-emerald-100 text-xs font-medium">
                        Total Dana Giveaway
                      </p>
                      <h2 className="text-3xl font-extrabold tracking-tight mt-0.5">
                        {formatRupiah(200000000)}
                      </h2>
                    </div>

                    <div className="space-y-2">
                      <div className="w-full h-2.5 bg-black/25 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-300 to-amber-400 rounded-full"
                          style={{ width: '50%' }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-white/10 rounded-xl p-2.5">
                          <p className="text-emerald-100 text-[11px]">Sudah Cair</p>
                          <p className="font-bold text-white mt-0.5">
                            {formatRupiah(100000000)}
                          </p>
                        </div>
                        <div className="bg-white/10 rounded-xl p-2.5">
                          <p className="text-emerald-100 text-[11px]">Sisa Dana</p>
                          <p className="font-bold text-white mt-0.5">
                            {formatRupiah(100000000)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setCurrentPage('CairkanPage')}
                      className="w-full py-3 bg-white text-emerald-700 font-bold text-sm rounded-xl shadow-sm hover:bg-emerald-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                      <Wallet className="w-4 h-4" />
                      <span>Tarik Dana Hadiah</span>
                    </button>
                  </section>

                  {/* WinnerAnnouncementSection */}
                  <section className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 text-[11px] font-bold rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Bukti Penerima Resmi
                      </span>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
                        Kuota: 10 Orang
                      </span>
                    </div>
                    <h3 className="font-extrabold text-slate-800 text-base pt-1">
                      Bukti yang sudah menerima hadiah dari kami
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Hanya 10 orang tercepat yang kami cari untuk menerima bantuan dari kami.
                    </p>
                  </section>

                  {/* WinnerInfoBannerSection */}
                  <section className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-3">
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-slate-800 text-sm">
                        Terpilih Sebagai Pemenang?
                      </h4>
                      <p className="text-xs text-slate-600">
                        Segera isi data rekening atau e-wallet Anda di menu Cairkan.
                      </p>
                      <p className="text-sm font-extrabold text-emerald-700 pt-0.5">
                        Hadiah: {formatRupiah(20000000)}
                      </p>
                    </div>
                    <button
                      onClick={() => setCurrentPage('CairkanPage')}
                      className="px-4 py-2.5 bg-amber-500 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-amber-600 shrink-0"
                    >
                      Cairkan
                    </button>
                  </section>

                  {/* DisbursementHistorySection */}
                  <section className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-800 text-sm">
                        Riwayat Pencairan Terbaru
                      </h3>
                      <span className="text-xs font-semibold text-slate-500">
                        6 Transaksi
                      </span>
                    </div>

                    {/* Search */}
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={disbursementSearch}
                        onChange={(e) => setDisbursementSearch(e.target.value)}
                        placeholder="Cari nama pemenang, bank, atau nomor resi"
                        className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    {/* Transactions List */}
                    <div className="space-y-2.5">
                      {filteredDisbursements.map((trx) => (
                        <div
                          key={trx.receipt}
                          onClick={() => {
                            if (trx.action === 'openReceiptModal') {
                              openBottomSheet('receipt', 'Bukti Pencairan Resmi', trx);
                            }
                          }}
                          className={`p-3 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-2 ${
                            trx.action === 'openReceiptModal'
                              ? 'cursor-pointer hover:bg-emerald-50/50 transition-colors'
                              : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-slate-800 text-xs truncate">
                              {trx.name}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {trx.method} ••••{trx.account} • {trx.date}
                            </p>
                            <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                              {trx.receipt}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-extrabold text-slate-800 text-xs">
                              {formatRupiah(trx.amount)}
                            </p>
                            <span
                              className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                trx.status === 'Cair'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-amber-100 text-amber-700'
                              }`}
                            >
                              {trx.status}
                            </span>
                          </div>
                        </div>
                      ))}
                      {filteredDisbursements.length === 0 && (
                        <p className="text-center text-xs text-slate-400 py-4">
                          Tidak ada transaksi yang cocok.
                        </p>
                      )}
                    </div>
                  </section>
                </div>
              )}

              {/* ========== CAIRKAN PAGE ========== */}
              {currentPage === 'CairkanPage' && (
                <div className="space-y-5">
                  <section className="bg-slate-800 text-white rounded-3xl p-5 shadow-md">
                    <p className="text-slate-300 text-xs mb-1">Saldo Dapat Ditarik</p>
                    <h2 className="text-3xl font-extrabold">{formatRupiah(balance)}</h2>
                  </section>

                  <section className="bg-blue-50 border border-blue-100 rounded-2xl p-3.5 flex items-start gap-3">
                    <Info className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                    <p className="text-xs text-blue-800 leading-relaxed">
                      Proses pencairan instan 1-5 menit ke E-Wallet (DANA, OVO, GoPay) atau Transfer Bank lokal 100% tanpa potongan.
                    </p>
                  </section>

                  <section className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-4">
                    <h3 className="font-bold text-slate-800 text-base">
                      Formulir Pencairan
                    </h3>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-2">
                        Pilih Metode Pencairan
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['DANA', 'OVO', 'BCA'].map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setSelectedMethod(method)}
                            className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all ${
                              selectedMethod === method
                                ? 'border-2 border-emerald-500 bg-emerald-50 text-emerald-700'
                                : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {method === 'BCA' ? 'Bank BCA' : method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Nomor Tujuan / Rekening
                      </label>
                      <input
                        type="tel"
                        value={withdrawAccount}
                        onChange={(e) => setWithdrawAccount(e.target.value)}
                        placeholder="Contoh: 081234567890"
                        className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Nominal Penarikan (Rp)
                      </label>
                      <input
                        type="number"
                        value={withdrawAmount}
                        onChange={(e) => setWithdrawAmount(e.target.value)}
                        placeholder="Minimal Rp 50.000"
                        className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <button
                      onClick={handleWithdraw}
                      className="w-full py-3.5 bg-emerald-600 text-white font-bold rounded-xl shadow-md hover:bg-emerald-700 active:scale-[0.98] transition-all text-sm"
                    >
                      Ajukan Pencairan Sekarang
                    </button>
                  </section>

                  <section className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                    <h3 className="font-bold text-slate-800 text-sm mb-3">
                      Riwayat Pencairan
                    </h3>
                    <div className="space-y-2.5 text-xs">
                      {withdrawHistory.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl"
                        >
                          <div>
                            <p className="font-bold text-slate-800">
                              {item.method} - {item.account}
                            </p>
                            <p className="text-slate-400">{item.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-slate-800">
                              {formatRupiah(item.amount)}
                            </p>
                            <span
                              className={`font-semibold ${
                                item.status === 'Berhasil'
                                  ? 'text-emerald-600'
                                  : 'text-amber-600'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ========== TESTIMONI PAGE ========== */}
              {currentPage === 'TestimoniPage' && (
                <div className="space-y-5">
                  <section>
                    <h2 className="text-xl font-extrabold text-slate-800">
                      Testimoni Pemenang
                    </h2>
                    <p className="text-xs text-slate-500">
                      Bukti nyata pencairan Giveaway Willie Salim
                    </p>
                  </section>

                  <section className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-100">
                      <p className="text-xs text-emerald-700 font-medium">
                        Total Tersalurkan
                      </p>
                      <p className="text-lg font-extrabold text-emerald-800">
                        Rp 1,85 Miliar
                      </p>
                    </div>
                    <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-100">
                      <p className="text-xs text-amber-700 font-medium">
                        Rating Member
                      </p>
                      <p className="text-lg font-extrabold text-amber-800">
                        4.9 / 5.0 ⭐
                      </p>
                    </div>
                  </section>

                  <section className="flex gap-2 overflow-x-auto pb-1">
                    {[
                      { id: 'all', label: 'Semua' },
                      { id: 'dana', label: 'Saldo DANA' },
                      { id: 'bank', label: 'Transfer Bank' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setTestiFilter(tab.id)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-colors ${
                          testiFilter === tab.id
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </section>

                  <section className="space-y-3">
                    {filteredTestimoni.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold text-slate-800 text-sm">
                            {item.name}
                          </span>
                          <span className="text-xs font-bold text-emerald-600">
                            {formatRupiah(item.amount)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">"{item.text}"</p>
                      </div>
                    ))}
                  </section>
                </div>
              )}

              {/* ========== TESTI VIDEO PAGE ========== */}
              {currentPage === 'TestiVideoPage' && (
                <div className="space-y-5">
                  <section className="bg-slate-900 rounded-3xl overflow-hidden text-white shadow-lg relative">
                    <div className="h-44 bg-gradient-to-tr from-emerald-800 to-slate-800 flex flex-col items-center justify-center relative">
                      <button
                        onClick={() =>
                          openBottomSheet(
                            'video',
                            'Pemutar Video Testimoni',
                            'Unboxing Hadiah iPhone 15 Pro - Andi Wijaya'
                          )
                        }
                        className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                      >
                        <Play className="w-6 h-6 ml-0.5 fill-white" />
                      </button>
                      <span className="mt-3 text-xs font-semibold bg-black/40 px-3 py-1 rounded-full">
                        Video Pilihan Minggu Ini
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-sm">
                        Unboxing Hadiah iPhone 15 Pro Max
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Oleh Andi Wijaya • Surabaya
                      </p>
                    </div>
                  </section>

                  <section className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() =>
                        openBottomSheet(
                          'video',
                          'Pemutar Video Testimoni',
                          'Cair Rp 1 Juta ke GoPay - Siska'
                        )
                      }
                      className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm cursor-pointer active:scale-95 transition-transform"
                    >
                      <div className="h-28 bg-slate-200 flex items-center justify-center relative">
                        <PlayCircle className="w-9 h-9 text-slate-700/80" />
                        <span className="absolute bottom-1.5 right-1.5 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
                          01:24
                        </span>
                      </div>
                      <div className="p-2.5">
                        <h4 className="font-bold text-xs text-slate-800 truncate">
                          Cair Rp 1 Juta ke GoPay
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Siska • Bandung
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() =>
                        openBottomSheet(
                          'video',
                          'Pemutar Video Testimoni',
                          'Menang Emas Antam 5g - Hendra'
                        )
                      }
                      className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm cursor-pointer active:scale-95 transition-transform"
                    >
                      <div className="h-28 bg-slate-200 flex items-center justify-center relative">
                        <PlayCircle className="w-9 h-9 text-slate-700/80" />
                        <span className="absolute bottom-1.5 right-1.5 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
                          00:58
                        </span>
                      </div>
                      <div className="p-2.5">
                        <h4 className="font-bold text-xs text-slate-800 truncate">
                          Menang Emas Antam 5g
                        </h4>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Hendra • Medan
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* ========== PROFILE PAGE ========== */}
              {currentPage === 'ProfilePage' && (
                <div className="space-y-4">
                  <section className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <User className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-slate-800 text-lg">
                        {userPhone}
                      </h2>
                      <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Akun Terverifikasi
                      </p>
                    </div>
                  </section>

                  <section className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex justify-between items-center">
                    <div>
                      <p className="text-xs text-emerald-700">Saldo Aktif</p>
                      <p className="font-extrabold text-emerald-800 text-lg">
                        {formatRupiah(balance)}
                      </p>
                    </div>
                    <button
                      onClick={() => setCurrentPage('CairkanPage')}
                      className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
                    >
                      Cairkan
                    </button>
                  </section>

                  <section className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 text-sm">
                    <button
                      onClick={() => setCurrentPage('DashboardPage')}
                      className="w-full p-4 flex items-center justify-between hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-3 font-medium text-slate-700">
                        <Ticket className="w-4 h-4 text-slate-400" /> Giveaway Saya
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </button>
                    <button
                      onClick={() => setCurrentPage('CairkanPage')}
                      className="w-full p-4 flex items-center justify-between hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-3 font-medium text-slate-700">
                        <History className="w-4 h-4 text-slate-400" /> Riwayat Transaksi
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </button>
                    <button
                      onClick={copyReferral}
                      className="w-full p-4 flex items-center justify-between hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-3 font-medium text-slate-700">
                        <Copy className="w-4 h-4 text-slate-400" /> Kode Referral:{' '}
                        <strong className="text-emerald-600">WILLIE26</strong>
                      </span>
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold">
                        Salin
                      </span>
                    </button>
                  </section>

                  <section className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 text-sm">
                    <div className="p-4 flex items-center justify-between">
                      <span className="flex items-center gap-3 font-medium text-slate-700">
                        <Bell className="w-4 h-4 text-slate-400" /> Notifikasi Giveaway
                      </span>
                      <input
                        type="checkbox"
                        checked={notifEnabled}
                        onChange={(e) => {
                          setNotifEnabled(e.target.checked);
                          showToast('Pengaturan notifikasi disimpan');
                        }}
                        className="w-5 h-5 accent-emerald-600 rounded"
                      />
                    </div>
                    <button
                      onClick={() =>
                        showToast('Pusat Bantuan: Hubungi WA 0800-1234-567')
                      }
                      className="w-full p-4 flex items-center justify-between hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-3 font-medium text-slate-700">
                        <Headphones className="w-4 h-4 text-slate-400" /> Pusat Bantuan
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </button>
                  </section>

                  <section className="pt-2 pb-4">
                    <button
                      onClick={handleLogout}
                      className="w-full py-3.5 bg-rose-50 text-rose-600 font-bold rounded-2xl border border-rose-100 hover:bg-rose-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      <LogOut className="w-4 h-4" /> Keluar Akun
                    </button>
                  </section>
                </div>
              )}
            </main>

            {/* BottomNav */}
            <nav className="bg-white border-t border-slate-200 px-2 py-2 grid grid-cols-4 gap-1 sticky bottom-0 z-20">
              {[
                { id: 'DashboardPage', label: 'Dashboard', icon: Home },
                { id: 'CairkanPage', label: 'Cairkan', icon: Wallet },
                { id: 'TestimoniPage', label: 'Testimoni', icon: MessageSquareHeart },
                { id: 'TestiVideoPage', label: 'Testi Video', icon: PlayCircle }
              ].map((nav) => {
                const Icon = nav.icon;
                const isActive = currentPage === nav.id;
                return (
                  <button
                    key={nav.id}
                    onClick={() => setCurrentPage(nav.id)}
                    className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                      isActive
                        ? 'text-emerald-600 bg-emerald-50 font-bold'
                        : 'text-slate-400 hover:text-slate-600 font-semibold'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-0.5" />
                    <span className="text-[10px]">{nav.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* ==================== 4. OVERLAY: BOTTOM SHEET ==================== */}
        {bottomSheet.isOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center">
            <div className="bg-white w-full max-w-[500px] rounded-t-3xl p-5 shadow-2xl animate-in slide-in-from-bottom duration-200">
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800 text-base">
                  {bottomSheet.title}
                </h3>
                <button
                  onClick={closeBottomSheet}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {bottomSheet.type === 'notification' && (
                <div className="space-y-2.5 mb-5">
                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                    <p className="font-bold text-emerald-800 text-xs">
                      Giveaway Baru Tersedia!
                    </p>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Jangan lewatkan Dana Kaget Rp 500rb hari ini.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="font-bold text-slate-800 text-xs">
                      Sistem Pencairan Aktif
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Semua metode E-Wallet dan Bank berjalan 100% tanpa potongan.
                    </p>
                  </div>
                </div>
              )}

              {bottomSheet.type === 'video' && (
                <div className="bg-slate-900 rounded-2xl h-48 flex flex-col items-center justify-center text-white p-4 text-center mb-5">
                  <Film className="w-10 h-10 text-emerald-400 mb-2" />
                  <p className="font-bold text-sm">{bottomSheet.extra}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Simulasi pemutaran video testimoni pemenang.
                  </p>
                </div>
              )}

              {bottomSheet.type === 'receipt' && bottomSheet.extra && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2.5 mb-5 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="flex items-center gap-1.5 font-bold text-slate-700">
                      <FileText className="w-4 h-4 text-emerald-600" />
                      {bottomSheet.extra.receipt}
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 font-bold rounded-md">
                      {bottomSheet.extra.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Nama Penerima</span>
                    <span className="font-bold text-slate-800">{bottomSheet.extra.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Metode & Rekening</span>
                    <span className="font-bold text-slate-800">
                      {bottomSheet.extra.method} ••••{bottomSheet.extra.account}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Tanggal</span>
                    <span className="font-semibold text-slate-700">{bottomSheet.extra.date}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200">
                    <span className="text-slate-500 font-semibold">Nominal Cair</span>
                    <span className="font-extrabold text-emerald-600 text-sm">
                      {formatRupiah(bottomSheet.extra.amount)}
                    </span>
                  </div>
                </div>
              )}

              <button
                onClick={closeBottomSheet}
                className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl text-sm"
              >
                Tutup
              </button>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toast.visible && (
          <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg">
            {toast.message}
          </div>
        )}
      </div>
    </div>
  );
}
