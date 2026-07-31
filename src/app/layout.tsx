import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/providers/AuthProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ToastContainer } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "Next Firebase Mobile Starter Kit",
  description: "Mobile-first starter kit dengan Next.js dan Firebase",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "StarterKit",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Link favicon eksplisit agar ThemeProvider bisa meng-update href-nya secara dinamis */}
        <link rel="icon" href="/favicon.ico" />
        {/*
          Script inline untuk apply warna tema dari localStorage SEBELUM render pertama.
          Ini adalah satu-satunya cara menghilangkan flash warna — harus synchronous di <head>.
          Membaca key "theme-color-storage" (Zustand persist) dan apply CSS variables langsung.
          Jika localStorage kosong (kunjungan pertama), fallback ke warna default globals.css.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  try {
    var raw = localStorage.getItem('theme-color-storage');
    if (!raw) return;
    var data = JSON.parse(raw);
    var state = data && data.state;
    if (!state) return;

    var primary = state.primaryColor || '#2563eb';
    var font = state.fontColor || '#111827';

    // Generate shades dari primary color menggunakan algoritma HSL
    function hexToHsl(hex) {
      var r = parseInt(hex.slice(1,3),16)/255;
      var g = parseInt(hex.slice(3,5),16)/255;
      var b = parseInt(hex.slice(5,7),16)/255;
      var max = Math.max(r,g,b), min = Math.min(r,g,b);
      var l = (max+min)/2;
      if (max===min) return [0,0,Math.round(l*100)];
      var d = max-min;
      var s = l>0.5 ? d/(2-max-min) : d/(max+min);
      var h = 0;
      if (max===r) h=((g-b)/d+(g<b?6:0))/6;
      else if (max===g) h=((b-r)/d+2)/6;
      else h=((r-g)/d+4)/6;
      return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
    }
    function hslToHex(h,s,l) {
      var sN=s/100, lN=l/100;
      var c=(1-Math.abs(2*lN-1))*sN;
      var x=c*(1-Math.abs((h/60)%2-1));
      var m=lN-c/2;
      var r=0,g=0,b=0;
      if(h<60){r=c;g=x;}else if(h<120){r=x;g=c;}
      else if(h<180){g=c;b=x;}else if(h<240){g=x;b=c;}
      else if(h<300){r=x;b=c;}else{r=c;b=x;}
      function toHex(n){return Math.round((n+m)*255).toString(16).padStart(2,'0');}
      return '#'+toHex(r)+toHex(g)+toHex(b);
    }

    var hs = hexToHsl(primary);
    var h = hs[0], s = hs[1];
    var shadeMap = {50:97,100:93,200:86,300:74,400:60,500:47,600:38,700:30,800:23,900:17};
    var root = document.documentElement;
    for (var shade in shadeMap) {
      root.style.setProperty('--color-primary-'+shade, hslToHex(h, s, shadeMap[shade]));
    }
    root.style.setProperty('--color-font-custom', font);
  } catch(e) {}
})();
            `,
          }}
        />
      </head>
      <body>
        <AuthProvider>
          <ThemeProvider>
            {children}
            <ToastContainer />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
