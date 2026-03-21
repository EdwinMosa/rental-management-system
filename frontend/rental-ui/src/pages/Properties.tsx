import { useEffect, useState } from "react"
import apiClient from "../api/apiClient"
import type { Property } from "../types/Property"
import "../css/Properties.css"

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState<{ key: keyof Property; direction: 'asc' | 'desc' }>({ key: 'name', direction: 'asc' })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<Partial<Property>>({})
  const [showForm, setShowForm] = useState(false)
  const [newProperty, setNewProperty] = useState({ name: "", address: "", monthlyRent: 0 })
  

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await apiClient.get("/properties")
      setProperties(res.data)
    } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load properties")
    } finally {
        setLoading(false)
    }
  }

  // Search & Filter
  const filteredProperties = properties.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.address.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Sort
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    const aValue = a[sortConfig.key]
    const bValue = b[sortConfig.key]

    if (typeof aValue === 'string') {
      return sortConfig.direction === 'asc'
        ? aValue.localeCompare(bValue as string)
        : (bValue as string).localeCompare(aValue)
    }

    if (typeof aValue === 'number') {
      return sortConfig.direction === 'asc'
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number)
    }

    return 0
  })

  // CRUD Operations
  const handleCreate = async () => {
    if (!newProperty.name || !newProperty.address || !newProperty.monthlyRent) {
      alert("Please fill all fields")
      return
    }

    try {
      const res = await apiClient.post("/properties", {
        name: newProperty.name,
        address: newProperty.address,
        monthlyRent: Number(newProperty.monthlyRent)
      })
      setProperties([...properties, res.data])
      setNewProperty({ name: "", address: "", monthlyRent: 0 })
      setShowForm(false)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      alert("Failed to create property. Error: {err.message}")
    }
  }

  const handleUpdate = async (id: string | number) => {
    try {
      const res = await apiClient.put(`/properties/${id}`, editData)
      setProperties(properties.map(p => p.id === id ? res.data : p))
      setEditingId(null)
      setEditData({})
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      alert("Failed to update property. Error: {err.message}")
    }
  }

  const handleDelete = async (id: string | number) => {
    if (!confirm("Are you sure you want to delete this property?")) return

    try {
      await apiClient.delete(`/properties/${id}`)
      setProperties(properties.filter(p => p.id !== id))
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      alert("Failed to delete property. Error: {err.message}")
    }
  }

  const handleSort = (key: keyof Property) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    })
  }

  if (loading) return <div className="properties-container"><h2>Properties</h2><p className="loading">Loading...</p></div>
  if (error) return <div className="properties-container"><h2>Properties</h2><p className="error">Error: {error}</p></div>

  return (
    <div className="properties-container">
      <div className="properties-header">
        <h2>Properties</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add Property"}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <input
            type="text"
            placeholder="Property Name"
            value={newProperty.name}
            onChange={(e) => setNewProperty({ ...newProperty, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Address"
            value={newProperty.address}
            onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })}
          />
          <input
            type="number"
            placeholder="Monthly Rent"
            value={newProperty.monthlyRent}
            onChange={(e) => setNewProperty({ ...newProperty, monthlyRent: Number(e.target.value) || 0 })}
          />
          <button className="btn btn-success" onClick={handleCreate}>Save</button>
        </div>
      )}

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or address..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <span className="result-count">{sortedProperties.length} results</span>
      </div>

      {sortedProperties.length === 0 ? (
        <p className="no-results">No properties found</p>
      ) : (
        <div className="table-wrapper">
          <table className="properties-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} className="sortable">
                  Property Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
                </th>
                <th onClick={() => handleSort('address')} className="sortable">
                  Address {sortConfig.key === 'address' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
                </th>
                <th onClick={() => handleSort('monthlyRent')} className="sortable">
                  Monthly Rent {sortConfig.key === 'monthlyRent' && (sortConfig.direction === 'asc' ? '▲' : '▼')}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedProperties.map(p => (
                <tr key={p.id} className={editingId === p.id ? 'editing' : ''}>
                  <td>
                    {editingId === p.id ? (
                      <input
                        type="text"
                        value={editData.name || p.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      />
                    ) : (
                      p.name
                    )}
                  </td>
                  <td>
                    {editingId === p.id ? (
                      <input
                        type="text"
                        value={editData.address || p.address}
                        onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                      />
                    ) : (
                      p.address
                    )}
                  </td>
                  <td>
                    {editingId === p.id ? (
                      <input
                        type="number"
                        value={editData.monthlyRent || p.monthlyRent}
                        onChange={(e) => setEditData({ ...editData, monthlyRent: Number(e.target.value) })}
                      />
                    ) : (
                      `R${p.monthlyRent.toLocaleString()}`
                    )}
                  </td>
                  <td className="actions">
                    {editingId === p.id ? (
                      <>
                        <button className="btn btn-success btn-sm" onClick={() => handleUpdate(p.id)}>Save</button>
                        <button className="btn btn-secondary btn-sm" onClick={() => { setEditingId(null); setEditData({}); }}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="btn btn-warning btn-sm" onClick={() => { setEditingId(p.id); setEditData(p); }}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}