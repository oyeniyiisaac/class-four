import { useState } from 'react'
import './Assignment.css'

const Assignment = () => {
    const [num, setNum] = useState(2022698032)
    const [accName, setAccName] = useState('')
    const [visible, setVisible] = useState(false)

    const randNum = () => {
        if (!accName.trim()) {
            alert('Please enter your Fullname to generate an account number.')
            return
        }

        const newNum = Math.floor(Math.random() * 10000000000)
        setNum(newNum)
        setVisible(true)
        setTimeout(() => setVisible(false), 7000)
    }

    return (
        <div className="bank-wrapper">
            <div className="bank-card">
                <div className="bank-header">
                    <h1 className="bank-title">Welcome Back</h1>
                    <p className="bank-sub">Secure bank portal — account summary below</p>
                </div>

                <div className="account-area">
                    <label className="account-label">Account Number</label>
                    <div className="account-row">
                        <input
                            type="text"
                            placeholder="Enter your Fullname"
                            className="name-input"
                            value={accName}
                            onChange={(event) => setAccName(event.target.value)}
                            className='accountName'
                        />
                        <input className="account-input" value={num} readOnly aria-label="account-number" />
                        <button className="generate-btn" onClick={randNum}>Generate</button>
                    </div>
                </div>

                {visible && (
                    <div className="account-banner" role="status">
                        <h3>{accName}, your account has been generated successfully!</h3>
                        <p>Thank you for opening an account with us! Your Account Number is: <strong>{num}</strong></p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Assignment
