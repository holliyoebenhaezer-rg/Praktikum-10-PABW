import { Link, useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        nama: '',
        tempat_lahir: '',
        tanggal_lahir: '',
    });

    function submit(e: any) {
        e.preventDefault();
        post('/biodata');
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-xl mx-auto bg-white shadow rounded-lg p-6">
                <h1 className="text-2xl font-bold text-gray-700 mb-4">
                    Tambah Biodata
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* Nama */}
                    <div>
                        <label className="block text-gray-600 mb-1">
                            Nama
                        </label>
                        <input
                            type="text"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            value={data.nama}
                            onChange={(e) =>
                                setData('nama', e.target.value)
                            }
                        />
                        {errors.nama && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.nama}
                            </p>
                        )}
                    </div>

                    {/* Tempat Lahir */}
                    <div>
                        <label className="block text-gray-600 mb-1">
                            Tempat Lahir
                        </label>
                        <input
                            type="text"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            value={data.tempat_lahir}
                            onChange={(e) =>
                                setData('tempat_lahir', e.target.value)
                            }
                        />
                        {errors.tempat_lahir && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.tempat_lahir}
                            </p>
                        )}
                    </div>

                    {/* Tanggal Lahir */}
                    <div>
                        <label className="block text-gray-600 mb-1">
                            Tanggal Lahir
                        </label>
                        <input
                            type="date"
                            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
                            value={data.tanggal_lahir}
                            onChange={(e) =>
                                setData('tanggal_lahir', e.target.value)
                            }
                        />
                        {errors.tanggal_lahir && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.tanggal_lahir}
                            </p>
                        )}
                    </div>

                    {/* Tombol */}
                    <div className="flex justify-end space-x-2">
                        <Link
                            href="/biodata"
                            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        >
                            Batal
                        </Link>
                        <button
                            disabled={processing}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
