"use client"

import { updateStatus } from '@/actions/contact'
import Form from 'next/form'
import React from 'react'

export const StatusButton = ({id}) => {
    const action = updateStatus.bind(null, id)
  return (
    <Form action={action}>
        <button className='bg-blue-500 text-white px-3 py-2 mt-2'>👍Mark Resolved</button>
    </Form>
  )
}
