<style>
    th { background: #999; color:fff; padding:5px 10px;  }
    td { border: solid #aaa; color: #999; padding:5px 10px;}
    table { margin: 0 0; padding: 0 0; }
</style>

<h1>Person インデックスページ</h1>

<table>
    <tr><th>Person</th><th>Board</th></tr>
    @foreach ($items as $item)
        <tr>
            <td>{{ $item->getData() }}</td>
            <td>@if($item->boards != null) 
                @foreach($item->boards as $bd)
                    {{ $bd->getData() }}<br>
                @endforeach
                @endif
            </td>
            {{-- <td>{{ Str::limit($item, 10, "...続きを読む")}}</td> --}}
        </tr>
    @endforeach 
</table>


{{-- <table>
    <tr><th>Name</th><th>Mail</th><th>Age</th></tr>
    @foreach ($items as $item)
        <tr>
            <td>{{ $item->name }}</td>
            <td>{{ $item->mail }}</td>
            <td>{{ $item->age }}</td>
        </tr>
    @endforeach
</table> --}}
