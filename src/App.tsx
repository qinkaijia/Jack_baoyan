import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'
import SchoolListPage from '@/pages/SchoolListPage'
import SchoolDetailPage from '@/pages/SchoolDetailPage'
import WishlistPage from '@/pages/WishlistPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="schools" element={<SchoolListPage />} />
          <Route path="schools/:id" element={<SchoolDetailPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
