import React from 'react'
import RootLayout from '../../../../layout/RootLayout'
import TitleHeader from '../../components/TitleHeader'
import Pagination from '../../components/pagination/Pagination'

const Users = () => {
  return (
    <RootLayout>
      <TitleHeader title="Users"/>

      <Pagination />
    </RootLayout>
  )
}

export default Users