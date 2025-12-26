<x-app-layout>
    <x-slot name="header">
        <div class="flex items-center justify-between">
            <h2 class="font-semibold text-2xl text-gray-800 leading-tight">
                📦 Daftar Inventaris (Sync)
            </h2>
        </div>
    </x-slot>

    <div class="py-10">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">

            {{-- CARD UTAMA --}}
            <div class="bg-green-50 shadow-lg rounded-xl p-6">

                {{-- HEADER ACTION --}}
                <div class="flex justify-between items-center mb-6">
                    <p class="text-gray-600">
                        Kelola data inventaris barang secara sinkron.
                    </p>

                    <a href="{{ route('sync.create') }}"
                       class="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition">
                        + Tambah Barang
                    </a>
                </div>

                {{-- PESAN SUKSES --}}
                @if(session('success'))
                    <div class="mb-5 px-4 py-3 rounded-lg bg-green-100 text-green-700 border border-green-300">
                        {{ session('success') }}
                    </div>
                @endif

                {{-- TABEL --}}
                <div class="overflow-x-auto rounded-lg border">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-green-50">
                        <tr class="bg-gradient-to-r from-green-600 to-green-500 text-white uppercase text-xs tracking-wider">
                            <th class="px-6 py-4 border-b border-green-700">No</th>
                            <th class="px-6 py-4 border-b border-green-700">Nama Barang</th>
                            <th class="px-6 py-4 border-b border-green-700">Kode</th>
                            <th class="px-6 py-4 border-b border-green-700">Kategori</th>
                            <th class="px-6 py-4 border-b border-green-700">Stok</th>
                            <th class="px-6 py-4 border-b border-green-700">Harga</th>
                            <th class="px-6 py-4 border-b border-green-700 text-center">Aksi</th>
                        </tr>
                        </thead>

                        <tbody class="bg-white divide-y divide-gray-100 text-sm text-gray-700">
                            @forelse($data as $item)
                                <tr class="hover:bg-gray-50 transition">
                                    <td class="px-6 py-4">{{ $loop->iteration }}</td>
                                    <td class="px-6 py-4 font-semibold text-gray-900">
                                        {{ $item->nama_barang }}
                                    </td>
                                    <td class="px-6 py-4">{{ $item->kode_barang }}</td>
                                    <td class="px-6 py-4">{{ $item->kategori }}</td>
                                    <td class="px-6 py-4">
                                        <span class="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                                            {{ $item->stok }}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 font-medium">
                                        Rp {{ number_format($item->harga) }}
                                    </td>
                                    <td class="px-6 py-4 text-center">
                                        <div class="flex justify-center gap-2">
                                            <a href="{{ route('sync.edit', $item->id) }}"
                                               class="px-3 py-1 text-xs rounded-md bg-yellow-500 text-white hover:bg-yellow-600 transition">
                                                Edit
                                            </a>

                                            <form action="{{ route('sync.destroy', $item->id) }}" method="POST"
                                                  onsubmit="return confirm('Yakin ingin menghapus data ini?');">
                                                @csrf
                                                @method('DELETE')
                                                <button
                                                    class="px-3 py-1 text-xs rounded-md bg-red-500 text-white hover:bg-red-600 transition">
                                                    Hapus
                                                </button>
                                            </form>
                                        </div>
                                    </td>
                                </tr>
                            @empty
                                <tr>
                                    <td colspan="7" class="px-6 py-8 text-center text-gray-500 italic">
                                        Belum ada data barang. Silakan tambah data.
                                    </td>
                                </tr>
                            @endforelse
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    </div>
</x-app-layout>
