import { useEffect, useState } from 'react'
import axios from 'axios'
import './style.css'

const URL = 'http://localhost:2020/customerapi/displayall'

function ViewAllCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.get(URL)
        setCustomers(response.data)
        setError('')
      } catch (err) {
        if (!err.response) {
          setError('Network Error - Server not responding')
        } else if (err.response?.status === 500) {
          setError('Internal Server Error - Failed to fetch customers')
        } else {
          setError('Bad Request - Unable to fetch customers')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCustomers()
  }, [])

  return (
    <section className="page-section">
      <h2>View All Customers</h2>
      {error && <p className="form-error">{error}</p>}
      {loading && <p className="table-info">Loading customers...</p>}
      {!loading && customers.length === 0 && !error && (
        <p className="table-info">No customers found.</p>
      )}

      {!loading && customers.length > 0 && (
        <div className="table-wrap">
          <p className="table-info">Total: {customers.length} customer(s)</p>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Salary</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.gender}</td>
                  <td>{customer.salary}</td>
                  <td>{customer.email}</td>
                  <td>{customer.contact}</td>
                  <td>{customer.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ViewAllCustomers