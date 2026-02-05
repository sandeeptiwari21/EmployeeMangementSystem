import React from 'react'
import Header from '../other/Header'
import TaskNumber from '../other/TaskNumber'
import TAskList from '../TaskList/TAskList'

const EmployeeDashboard = () => {
  return (
    <div className='p-10 bg-[#icicic] h-screen'>
      <Header />
      <TaskNumber />
      <TAskList />
    </div>
  )
}

export default EmployeeDashboard
