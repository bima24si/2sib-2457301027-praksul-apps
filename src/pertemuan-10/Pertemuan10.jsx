import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Container,
  FeatureSection,
  Footer,
  HeroSection,
  InputField,
  Loading,
  Modal,
  ProductSection,
  SelectField,
  Table,
  TextArea,
} from './components'
import './pertemuan10.css'

const products = [
  {
    id: 1,
    title: 'Laptop Asus',
    category: 'Elektronik',
    price: 'Rp8.000.000',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    description: 'Laptop ringan untuk belajar, desain, dan kebutuhan kuliah.',
  },
  {
    id: 2,
    title: 'Sepatu Sport',
    category: 'Fashion',
    price: 'Rp450.000',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    description: 'Sepatu nyaman untuk aktivitas harian dan olahraga ringan.',
  },
  {
    id: 3,
    title: 'Smartphone',
    category: 'Elektronik',
    price: 'Rp3.500.000',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    description: 'Performa cepat dengan kamera jernih dan baterai awet.',
  },
]

const headers = ['No', 'Nama Produk', 'Kategori', 'Harga', 'Aksi']
const features = [
  'Component membuat kode lebih rapi dan mudah digunakan ulang.',
  'Props membantu component menerima data yang berbeda.',
  'Children membuat isi component lebih fleksibel.',
]

function Pertemuan10() {
  return (
    <div className="meeting-page">
      <HeroSection
        title="Pertemuan 10"
        subtitle="Component React"
        description="Playground untuk mempraktikkan basic, layout, data display, form, feedback, dan section component dalam satu halaman."
      />

      <Container className="meeting-content">
        <section className="intro-grid">
          <Card>
            <Badge type="info">Materi</Badge>
            <h2>Belajar Memecah UI</h2>
            <p>
              Component adalah bagian kecil dari tampilan yang bisa digunakan
              berulang. Di halaman ini setiap bagian dibuat sebagai component
              terpisah agar struktur kode lebih jelas.
            </p>
          </Card>

          <Alert type="warning">
            Jangan asal copy-paste. Perhatikan penggunaan props, children, dan
            proses pemanggilan component pada halaman utama.
          </Alert>
        </section>

        <FeatureSection title="1. Basic Component" features={features} />

        <section className="demo-section">
          <div className="section-heading">
            <Badge>Button</Badge>
            <h2>Reusable Button</h2>
            <p>Warna tombol diganti melalui props type.</p>
          </div>
          <div className="button-row">
            <Button>Simpan</Button>
            <Button type="secondary">Edit</Button>
            <Button type="danger">Hapus</Button>
            <Button type="success">Selesai</Button>
          </div>
        </section>

        <section className="demo-section">
          <div className="section-heading">
            <Badge type="danger">Avatar</Badge>
            <h2>Avatar Pengguna</h2>
          </div>
          <div className="avatar-row">
            <Avatar name="Budi" />
            <Avatar name="Siti" />
            <Avatar name="Raka" />
          </div>
        </section>

        <section className="demo-section">
          <div className="section-heading">
            <Badge type="success">2. Layout Component</Badge>
            <h2>Container dan Footer</h2>
            <p>Layout component membantu menyusun struktur besar halaman.</p>
          </div>
          <div className="layout-preview">
            <h3>Daftar Produk</h3>
            <p>Konten ini berada di dalam component Container.</p>
          </div>
        </section>

        <ProductSection title="3. Data Display Component" products={products} />

        <section className="demo-section">
          <div className="section-heading">
            <Badge type="info">Table</Badge>
            <h2>Tabel Produk</h2>
          </div>
          <Table headers={headers}>
            {products.map((product, index) => (
              <tr key={product.id}>
                <td>{index + 1}</td>
                <td>{product.title}</td>
                <td>{product.category}</td>
                <td>{product.price}</td>
                <td>
                  <Button type="secondary">Detail</Button>
                </td>
              </tr>
            ))}
          </Table>
        </section>

        <section className="demo-section form-grid">
          <div className="section-heading">
            <Badge type="danger">4. Form Component</Badge>
            <h2>Form Produk</h2>
            <p>Input dibuat terpisah agar mudah dipakai ulang.</p>
          </div>
          <form className="product-form">
            <InputField label="Nama Produk" placeholder="Contoh: Tas Kuliah" />
            <SelectField
              label="Kategori"
              options={['Elektronik', 'Fashion', 'Aksesoris']}
            />
            <TextArea label="Deskripsi" placeholder="Tulis deskripsi produk" />
            <Button type="success">Kirim Data</Button>
          </form>
        </section>

        <section className="demo-section">
          <div className="section-heading">
            <Badge>5. Feedback Component</Badge>
            <h2>Alert, Loading, Modal</h2>
          </div>
          <div className="feedback-grid">
            <Alert type="success">Data produk berhasil disimpan.</Alert>
            <Loading />
            <Modal title="Contoh Modal">
              Modal digunakan untuk menampilkan informasi penting di atas
              halaman.
            </Modal>
          </div>
        </section>
      </Container>

      <Footer />
    </div>
  )
}

export default Pertemuan10
