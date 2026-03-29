import { test, expect } from '@playwright/test'
import bookingData from './fixtures/api-test-data.json'

const baseUrl = bookingData.api_test_base_url

/** This configuration is used to run the tests in serial mode, allowing the token to be used in all tests */
test.describe.configure({ mode: 'serial' })

test.describe('restful-booker API', () => {
  let token = ''
  let bookingId = 0
  let headers = {
    'Content-Type': 'application/json',
  }

  const booking = bookingData.booking

  test('POST /auth', async ({ request }) => {
    const body = bookingData.api_test_valid_credentials

    const response = await request.post(`${baseUrl}/auth`, { data: body, headers })

    await expect(response).toBeOK()
    const json = await response.json()
    token = json.token
  })

  test('POST /booking', async ({ request }) => {
    const response = await request.post(`${baseUrl}/booking`, { data: booking, headers })

    await expect(response).toBeOK()
    const responseBody = await response.json()
    expect(responseBody).toHaveProperty('bookingid')
    expect(responseBody).toMatchObject({
      bookingid: expect.any(Number),
      booking: { ...booking }
    })
    bookingId = responseBody.bookingid
  })

  test('GET /booking/{bookingId}', async ({ request }) => {
    const response = await request.get(`${baseUrl}/booking/${bookingId}`)
    await expect(response).toBeOK()
    const responseBody = await response.json()

    expect(responseBody).toMatchObject(booking)
  })

  test('PUT /booking/{bookingId}', async ({ request }) => {
    const body = bookingData.updated_booking
    const header = {
      ...headers,
      'Cookie': `token=${token}`
    }

    const response = await request.put(`${baseUrl}/booking/${bookingId}`, { data: body, headers: header })
    await expect(response).toBeOK()
    const responseBody = await response.json()
    expect(responseBody).toMatchObject(body)
  })

  test('DELETE /booking/{bookingId}', async ({ request }) => {
    const header = {
      ...headers,
      'Cookie': `token=${token}`
    }

    const response = await request.delete(`${baseUrl}/booking/${bookingId}`, { headers: header })
    await expect(response).toBeOK()

    const getAfterDelete = await request.get(`${baseUrl}/booking/${bookingId}`)
    await expect(getAfterDelete).not.toBeOK()
  })
})
