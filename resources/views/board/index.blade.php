<style>
    th { background: #999; color:fff; padding:5px 10px;  }
    td { border: solid #aaa; color: #999; padding:5px 10px;}
    table { margin: 0 0; padding: 0 0; }
</style>

<h1>Board index</h1>
<table>
    <tr><th>Data</th></tr>
        @foreach ($items as $item)
        <tr>
            <td> {{$item->getData() }} </td>
        </tr>
        @endforeach
</table>
