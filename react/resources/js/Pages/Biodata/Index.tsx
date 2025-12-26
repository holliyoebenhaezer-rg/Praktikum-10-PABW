import { Link, usePage, router } from '@inertiajs/react';

export default function Index() {
    const { biodatas } = usePage().props as any;

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto bg-white shadow rounded-lg p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-gray-700">
                        Daftar Biodata
                    </h1>
                    <Link
                        href="/biodata/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Tambah Data
                    </Link>
                </div>

                <table className="w-full border border-gray-200">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-4 py-2 text-left">Nama</th>
                            <th className="border px-4 py-2 text-left">
                                Tempat Lahir
                            </th>
                            <th className="border px-4 py-2 text-left">
                                Tanggal Lahir
                            </th>
                            <th className="border px-4 py-2 text-center">
                                Aksi
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {biodatas.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="text-center py-4 text-gray-500"
                                >
                                    Data kosong
                                </td>
                            </tr>
                        ) : (
                            biodatas.map((data: any) => (
                                <tr key={data.id} className="hover:bg-gray-50">
                                    <td className="border px-4 py-2">
                                        {data.nama}
                                    </td>
                                    <td className="border px-4 py-2">
                                        {data.tempat_lahir}
                                    </td>
                                    <td className="border px-4 py-2">
                                        {data.tanggal_lahir}
                                    </td>
                                    <td className="border px-4 py-2 text-center space-x-2">
                                        <Link
                                            href={`/biodata/${data.id}/edit`}
                                            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => {
                                                if (
                                                    confirm(
                                                        'Yakin hapus data?',
                                                    )
                                                ) {
                                                    router.delete(
                                                        `/biodata/${data.id}`,
                                                    );
                                                }
                                            }}
                                            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
