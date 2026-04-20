import { Box, Card, Button, Text, Heading, Stack } from '@chakra-ui/react'

function App() {
  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="gray.50" p={4}>
      {/* Pembungkus utama Card */}
      <Card.Root maxW="sm" borderWidth="1px" borderRadius="lg" overflow="hidden" boxShadow="md" bg="white">
        
        {/* Bagian isi teks */}
        <Card.Body>
          <Stack gap={4}>
            <Heading size="md">Sewa Mobil Harian</Heading>
            <Text color="gray.600">
              Nikmati perjalanan nyaman dengan armada terbaik kami. Paket sudah termasuk asuransi perjalanan dan dukungan pelanggan 24/7.
            </Text>
          </Stack>
        </Card.Body>
        
        {/* Bagian bawah untuk Tombol */}
        <Card.Footer justifyContent="flex-end">
          <Button variant="outline" colorPalette="blue" mr={3}>
            Lihat Armada
          </Button>
          <Button colorPalette="blue">
            Pesan Sekarang
          </Button>
        </Card.Footer>

      </Card.Root>
    </Box>
  )
}

export default App