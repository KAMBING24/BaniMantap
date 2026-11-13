export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--text-primary)" }}>H. SONI DANISWARA, S.E.</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--accent-neon)", marginTop: "2px" }}>
            KETUA BADAN KEHORMATAN DPRD KOTA BANDUNG &amp; ANGGOTA KOMISI 4
          </div>
        </div>
        <div className="footer-copy">[BDO // 107.6098° E • 6.9175° S] &copy; {new Date().getFullYear()} BANI MANTAP. HAK CIPTA DILINDUNGI.</div>
      </div>
    </footer>
  );
}
