<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-white bg-gradient-to-r from-green-600 to-green-500 px-6 py-3 rounded-lg shadow">
            {{ __('Edit Barang Inventaris') }}
        </h2>
    </x-slot>

    <div class="py-12 bg-gray-50">
        <div class="max-w-4xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white shadow-lg rounded-xl p-8">

                <form action="{{ route('sync.update', $barang->id) }}" method="POST">
                    @csrf
                    @method('PUT')

                    {{-- Nama Barang --}}
                    <div class="mb-5">
                        <label class="block text-gray-700 text-sm font-semibold mb-2">
                            Nama Barang
                        </label>
                        <input type="text" name="nama_barang"
                            value="{{ $barang->nama_barang }}"
                            class="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            required>
                    </div>

                    {{-- Kode Barang --}}
                    <div class="mb-5">
                        <label class="block text-gray-700 text-sm font-semibold mb-2">
                            Kode Barang
                        </label>
                        <input type="text" name="kode_barang"
                            value="{{ $barang->kode_barang }}"
                            class="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            required>
                    </div>

                    {{-- Kategori --}}
                    <div class="mb-5">
                        <label class="block text-gray-700 text-sm font-semibold mb-2">
                            Kategori
                        </label>
                        <input type="text" name="kategori"
                            value="{{ $barang->kategori }}"
                            class="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            required>
                    </div>

                    {{-- Stok & Harga --}}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block text-gray-700 text-sm font-semibold mb-2">
                                Stok
                            </label>
                            <input type="number" name="stok"
                                value="{{ $barang->stok }}"
                                class="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                required>
                        </div>

                        <div>
                            <label class="block text-gray-700 text-sm font-semibold mb-2">
                                Harga (Rp)
                            </label>
                            <input type="number" name="harga"
                                value="{{ $barang->harga }}"
                                class="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                required>
                        </div>
                    </div>

                    {{-- Tombol --}}
                    <div class="flex justify-between items-center mt-8">
                        <a href="{{ route('sync.index') }}"
                           class="text-gray-600 hover:text-blue-600 font-medium">
                            ← Kembali
                        </a>

                        <button type="submit"
                            class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow">
                            Update Data
                        </button>
                    </div>

                </form>

            </div>
        </div>
    </div>
</x-app-layout>
