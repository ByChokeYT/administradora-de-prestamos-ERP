<footer class="main-footer">
    <div class="float-right d-none d-sm-block">
        <b>{{trans_choice('core::general.version',1)}}</b> {{$system_version}}
    </div>
    <strong>Copyright &copy; {{ date("Y") }} <a href="{{url('/')}}">{{$company_name}}</a>.</strong> {{__('core::general.all_rights_reserved')}}.
</footer>