import { Link, useForm, usePage } from '@inertiajs/react';

export default function Edit() {
    const { biodata } = usePage().props as any;

    const { data, setData, put, processing, errors } = useForm({
        nama: biodata.nama,
        tempat_lahir: biodata.tempat_lahir,
        tanggal_lahir: biodata.tanggal_lahir,
    });

    function submit(e: any) {
        e.preventDefault();
        put(`/biodata/${biodata.id}`);
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-xl mx-auto bg-white shadow rounded-lg p-6">
                <h1 className="text-2xl font-bold text-gray-700 mb-4">
                    Edit Biodata
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-gray-600 mb-1">
                            Nama
                        </label>
                        <input
                            type="text"
                            className="w-full border rounded px-3 py-2"
                            value={data.nama}
                            onChange={(e) =>
                                setData('nama', e.target.value)
                            }
                        />
                        {errors.nama && (
                            <p className="text-red-500 text-sm">
                                {errors.nama}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-gray-600 mb-1">
                            Tempat Lahir
                        </label>
                        <input
                            type="text"
                            className="w-full border rounded px-3 py-2"
                            value={data.tempat_lahir}
                            onChange={(e) =>
                                setData('tempat_lahir', e.target.value)
                            }
                        />
                        {errors.tempat_lahir && (
                            <p className="text-red-500 text-sm">
                                {errors.tempat_lahir}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-gray-600 mb-1">
                            Tanggal Lahir
                        </label>
                        <input
                            type="date"
                            className="w-full border rounded px-3 py-2"
                            value={data.tanggal_lahir}
                            onChange={(e) =>
                                setData('tanggal_lahir', e.target.value)
                            }
                        />
                        {errors.tanggal_lahir && (
                            <p className="text-red-500 text-sm">
                                {errors.tanggal_lahir}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-2">
                        <Link
                            href="/biodata"
                            className="px-4 py-2 bg-gray-300 rounded"
                        >
                            Batal
                        </Link>
                        <button
                            disabled={processing}
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
