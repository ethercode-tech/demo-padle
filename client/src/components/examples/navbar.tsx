import { Navbar } from "../navbar";
import { ThemeProvider } from "@/lib/theme-provider";

export default function NavbarExample() {
  return (
    <ThemeProvider>
      <Navbar />
    </ThemeProvider>
  );
}
